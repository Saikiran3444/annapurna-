import React, { useState } from 'react';
import { Language, Product, CartItem, Order, CouponCode } from '../types';
import { deliveryZonesList } from '../data/appData';
import { 
  Search, SlidersHorizontal, Star, ShoppingCart, 
  Trash2, Plus, Minus, Tag, MapPin, 
  AlertCircle, Sparkles, User, BadgeCheck, X, FileText 
} from 'lucide-react';

interface ShopProps {
  language: Language;
  products: Product[];
  cartItems: CartItem[];
  coupons: CouponCode[];
  onUpdateCart: (cart: CartItem[]) => void;
  onPlaceOrder: (order: Order) => void;
  onRequestAISuggestionsTab: () => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  showCartPanel?: boolean;
  setShowCartPanel?: (sh: boolean) => void;
}

export default function Shop({
  language,
  products,
  cartItems,
  coupons,
  onUpdateCart,
  onPlaceOrder,
  onRequestAISuggestionsTab,
  searchQuery: sharedSearchQuery,
  setSearchQuery: sharedSetSearchQuery,
  showCartPanel: sharedShowCartPanel,
  setShowCartPanel: sharedSetShowCartPanel
}: ShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const searchQuery = sharedSearchQuery !== undefined ? sharedSearchQuery : localSearchQuery;
  const setSearchQuery = sharedSetSearchQuery !== undefined ? sharedSetSearchQuery : setLocalSearchQuery;
  
  const [activeProductDetail, setActiveProductDetail] = useState<Product | null>(null);
  
  // Cart & Checkout states
  const [localShowCartPanel, setLocalShowCartPanel] = useState(false);
  const showCartPanel = sharedShowCartPanel !== undefined ? sharedShowCartPanel : localShowCartPanel;
  const setShowCartPanel = sharedSetShowCartPanel !== undefined ? sharedSetShowCartPanel : setLocalShowCartPanel;

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<CouponCode | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [custPin, setCustPin] = useState('500081');
  const [payMethod, setPayMethod] = useState<'cod' | 'upi'>('cod');
  const [showUpiQR, setShowUpiQR] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);

  const categories = ['All', 'Rice & Millets', 'Pulses', 'Cold-Pressed Oils', 'Spices', 'Dry Fruits', 'Fruits & Vegetables', 'Organic Snacks'];

  const t = {
    en: {
      searchPlaceholder: 'Search grains, pulses, fresh greens (English / Telugu)...',
      bestSeller: 'Bestseller',
      freshSourced: 'Fresh Arrival',
      addToCart: 'Add to Cart',
      outOfStock: 'Sold Out',
      itemsLeft: 'Only {{qty}} units left!',
      nutritionalTitle: 'Nutritional Sourcing Analysis:',
      organicCert: 'NPOP Organic Cert Passed',
      labDownload: 'View Sourcing Lab Test Report',
      labDownloadSuccess: 'Sourcing report downloaded! Chemical pesticide residues: 0.00% detected.',
      farmerLink: 'Sourced directly from Farmer:',
      cartTitle: 'Annapurna Organic Cart',
      emptyCart: 'Your organic cart is empty. Pick items from our seasonal harvest to start!',
      summaryTitle: 'Order checkout summary',
      subtotal: 'Cart Subtotal',
      couponDisc: 'Promo Savings',
      deliveryFee: 'Direct-to-Farmer logistics',
      totalAmt: 'Final Payable Amount',
      couponPlaceholder: 'Enter code (ANNAPURNA10, FRESH20)',
      applyBtn: 'Apply Promo',
      couponSuccess: 'Success! {{disc}}% discount activated.',
      invalidCoupon: 'Invalid or inactive coupon code.',
      checkoutDetails: 'Secure Residence Delivery Details',
      nameLabel: 'Your Humble Name',
      phoneLabel: 'Recipient Mobile Number',
      emailLabel: 'Email Identifier (Optional)',
      addressLabel: 'Residence Drop Address',
      pinOption: 'Select Express Delivery Zone PIN',
      payOptCod: 'Cash / Pay on Delivery (COD)',
      payOptUpi: 'Express UPI scan (Save paper)',
      placeBtn: 'Confirm & Place Sourcing Order',
      upiHeader: 'Scan QR to Pay Instantly (Simulated UPI)',
      upiSub: 'Open GPay, PhonePe or Paytm on your devices and scan the Annapurna Organic mercantile QR code safely.',
      upiConfirmBtn: 'Confirm payment receipt',
      viewCert: 'Organic Lab Tested',
      aiHelp: 'Bored of regular meals? Try our smart AI Recipe suggestion helper!',
      aiHelpBtn: 'Launch AI Chef',
      farmerVillage: 'Harvested in:'
    },
    te: {
      searchPlaceholder: 'బియ్యం, పప్పులు, తోటకూరలు శోధించండి (ఇంగ్లీష్ / తెలుగు)...',
      bestSeller: 'అత్యధిక కొనుగోలు',
      freshSourced: 'తాజా తోట సరుకు',
      addToCart: 'కార్ట్ చేయి',
      outOfStock: 'పూర్తయింది',
      itemsLeft: 'కేవలం {{qty}} వస్తువులు మాత్రమే ఉన్నాయి!',
      nutritionalTitle: 'పోషక విలువల విశేషాలు:',
      organicCert: 'సేంద్రీయ ధృవీకరణ నివేదిక',
      labDownload: 'ల్యాబ్ నివేదిక ప్రింట్',
      labDownloadSuccess: 'ల్యాబ్ నివేదిక డౌన్‌లోడ్ చేయబడింది! ఎటువంటి రసాయన కల్తీలు లేవు.',
      farmerLink: 'పండించిన రైతు:',
      cartTitle: 'అన్నపూర్ణ ఆర్గానిక్ కార్ట్',
      emptyCart: 'మీ బుట్ట ఖాళీగా ఉంది. ఈరోజు పండిన పంటలని ఎంచుకోండి!',
      summaryTitle: 'ఆర్డర్ ధరల వివరాలు',
      subtotal: 'మొత్తం వెల',
      couponDisc: 'ప్రత్యేక రాయితీ',
      deliveryFee: 'నేరుగా రైతు రవాణా ఛార్జీ',
      totalAmt: 'మొత్తం చెల్లించవలసిన వెల',
      couponPlaceholder: 'కూపన్ కోడ్ (उदा. ANNAPURNA10)',
      applyBtn: 'రాయితీ పొందు',
      couponSuccess: 'అత్యద్భుతం! {{disc}}% రికార్డు ఆదా సక్రియం చేయబడింది.',
      invalidCoupon: 'దయచేసి సరైన కూపన్ కోడ్ ఎంటర్ చేయండి.',
      checkoutDetails: 'రక్షణ మరియు సురక్షిత డెలివరీ చిరునామా',
      nameLabel: 'మీ పూర్తి పేరు',
      phoneLabel: 'గ్రహీత ఫోన్ నంబర్',
      emailLabel: 'ఈమెయిల్',
      addressLabel: 'ఇంటి చిరునామా',
      pinOption: 'డెలివరీ చేయవలసిన పిన్ కోడ్ ఎంచుకోండి',
      payOptCod: 'క్యాష్ ఆన్ డెలివరీ (క్యాష్/యూపీఐ డెలివరీ వస్తే చాలు)',
      payOptUpi: 'ఆన్‌లైన్ యూపీఐ పేమెంట్ (కాగితరహితం)',
      placeBtn: 'ఆర్డర్ పెట్టి రైతులకు మద్దతు ఇవ్వండి',
      upiHeader: 'యూపీఐ క్యూఆర్ ద్వారా చెల్లించండి',
      upiSub: 'మీ మొబైల్‌లోని గూగుల్ పే, ఫోన్ పే లేదా పేటీఎం ద్వారా స్కాన్ చేసి సురక్షిత చెల్లింపు జరపండి.',
      upiConfirmBtn: 'పేమెంట్ పూర్తి చేసినట్లు సమ్మతించు',
      viewCert: 'ల్యాబ్ ల్యాబ్‌లో పరీక్షించబడింది',
      aiHelp: 'మొనోటోనస్ వంటలతో విసిగిపోయారా? మా ఏఐ వంటకాల అసిస్టెంట్‌ని సంప్రదించండి!',
      aiHelpBtn: 'ఏఐ చెఫ్‌ని ప్రారంభించు',
      farmerVillage: 'పండించిన గ్రామం:'
    }
  }[language];

  // Filtering products
  const filteredProducts = products.filter(p => {
    const query = searchQuery.toLowerCase().trim();
    const queryMatch = 
      p.nameEn.toLowerCase().includes(query) || 
      p.nameTe.toLowerCase().includes(query) ||
      p.descriptionEn.toLowerCase().includes(query) || 
      p.descriptionTe.toLowerCase().includes(query);
      
    const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
    return queryMatch && catMatch;
  });

  // Cart operations
  const handleAddToCart = (product: Product) => {
    const existing = cartItems.find(items => items.product.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        alert(language === 'en' ? 'Cannot exceed live farm reserves!' : 'తోట నిల్వల కంటే ఎక్కువ ఆర్డర్ చేయలేరు!');
        return;
      }
      onUpdateCart(cartItems.map(it => it.product.id === product.id ? { ...it, quantity: it.quantity + 1 } : it));
    } else {
      onUpdateCart([...cartItems, { product, quantity: 1, subscriptionFrequency: 'once' }]);
    }
  };

  const handleUpdateQty = (prodId: string, amount: number) => {
    const target = cartItems.find(it => it.product.id === prodId);
    if (!target) return;

    const newQty = target.quantity + amount;
    if (newQty <= 0) {
      onUpdateCart(cartItems.filter(it => it.product.id !== prodId));
    } else {
      if (newQty > target.product.stock) {
        alert(language === 'en' ? 'Cannot exceed live farm reserves!' : 'తోట నిల్వల కంటే ఎక్కువ ఆర్డర్ చేయలేరు!');
        return;
      }
      onUpdateCart(cartItems.map(it => it.product.id === prodId ? { ...it, quantity: newQty } : it));
    }
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    const matched = coupons.find(c => c.code === code);
    if (matched) {
      setAppliedCoupon(matched);
    } else {
      setAppliedCoupon(null);
      setCouponError(t.invalidCoupon);
    }
  };

  const calculateFinance = () => {
    const subtotal = cartItems.reduce((acc, it) => acc + (it.product.price * it.quantity), 0);
    const discount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercent / 100)) : 0;
    const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 35;
    const finalAmount = subtotal - discount + deliveryFee;

    return { subtotal, discount, deliveryFee, finalAmount };
  };

  const finance = calculateFinance();

  const handleSourcingLabReceipt = () => {
    alert(t.labDownloadSuccess);
  };

  const handleCheckoutFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (!custName || !custPhone || !custAddress) {
      alert(language === 'en' ? 'Please complete residence details.' : 'దయచేసి మీ డెలివరీ చిరునామా సమర్పించండి.');
      return;
    }

    if (payMethod === 'upi') {
      setShowUpiQR(true);
    } else {
      completeOrderPlacement();
    }
  };

  const completeOrderPlacement = () => {
    setIsOrdering(true);
    setShowUpiQR(false);

    setTimeout(() => {
      const selectedZone = deliveryZonesList.find(z => z.pin === custPin);

      const placed: Order = {
        id: `ANN-${Math.floor(100000 + Math.random() * 900000)}`,
        items: [...cartItems],
        total: finance.subtotal,
        discount: finance.discount,
        finalAmount: finance.finalAmount,
        status: 'pending',
        customerName: custName,
        customerPhone: custPhone,
        customerEmail: custEmail,
        address: custAddress,
        pinCode: custPin,
        paymentMethod: payMethod,
        deliveryBoyName: selectedZone?.assignedDeliveryBoy || 'Ravi Kumar',
        deliveryBoyPhone: selectedZone?.deliveryBoyPhone || '+91 98480 22334',
        createdAt: new Date().toISOString(),
        trackingSteps: [
          { status: 'pending', titleEn: 'Harvest Received', titleTe: 'ఆర్డర్ సేకరించబడింది', descriptionEn: 'Our farm assistants booked and are picking items on Guntur/Prakasam soils.', descriptionTe: 'ప్రకాశం, గుంటూరు గ్రామాలలో ఉన్న మీ పొలం నుండి రైతులు సేకరిస్తున్నారు.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), active: true, done: true },
          { status: 'packed', titleEn: 'Hygienically Packed', titleTe: 'ధాన్యాలు ప్యాక్ చేయబడ్డాయి', descriptionEn: 'Items put securely into ozone sanitised bio bags and glass containers.', descriptionTe: 'అన్ని రకాల కూరగాయలు రసాయన రహితంగా గాజు, కాటన్ బ్యాగులలో ప్యాక్ చేయబడ్డాయి.', time: '--:--', active: false, done: false },
          { status: 'shipping', titleEn: 'Rider Out on Ingress', titleTe: 'డెలివరీ భాగస్వామి బయలుదేరారు', descriptionEn: 'Express courier dispatched from local city hub directly.', descriptionTe: 'వేగవంతమైన రవాణా తో డెలివరీ బాయ్ మీ చిరునామాకు బయల్దేరారు.', time: '--:--', active: false, done: false },
          { status: 'delivered', titleEn: 'Safe Food Arrived!', titleTe: 'సురక్షిత ఆహారం చేరింది', descriptionEn: 'Handover complete to client. Zero chemical guarantee succeeded.', descriptionTe: 'మీ ఆరోగ్యకరమైన వంటశాల డెలివరీ పూర్తయింది.', time: '--:--', active: false, done: false }
        ]
      };

      onPlaceOrder(placed);
      onUpdateCart([]); // Clear cart
      setAppliedCoupon(null);
      setCouponInput('');
      setIsOrdering(false);
      setShowCartPanel(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Category Slider Header */}
      <div className="bg-white py-4 border-y border-stone-200 sticky top-0 z-20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Categories sliding array */}
        <div className="flex gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar px-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-4 py-2 rounded-full font-semibold shrink-0 transition cursor-pointer ${
                  isSelected 
                    ? 'bg-emerald-900 text-stone-100 shadow-sm' 
                    : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search bar */}
        <div className="relative mx-2 md:mx-0 w-full md:w-80 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-stone-50 border rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-800 placeholder-stone-450 focus:outline-none focus:ring-2 focus:ring-emerald-800"
          />
        </div>
      </div>

      {/* AI helper callout */}
      <div className="bg-gradient-to-r from-amber-550 to-amber-700 bg-amber-900 text-amber-50 rounded-2xl p-5 border border-amber-800 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm my-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-800 text-white rounded-xl">
            <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-white text-base leading-snug">
              {t.aiHelp}
            </h4>
            <p className="text-stone-300 text-xs mt-0.5">
              Select items in your cart to build instant customized, traditional recipe instructions with nutritional details in seconds!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRequestAISuggestionsTab}
          className="bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md shrink-0 active:scale-95"
        >
          {t.aiHelpBtn}
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-2 md:px-0">
        {filteredProducts.map((p) => {
          const prodName = language === 'en' ? p.nameEn : p.nameTe;
          const prodDesc = language === 'en' ? p.descriptionEn : p.descriptionTe;
          const prodUnit = language === 'en' ? p.unitEn : p.unitTe;
          const matchedCartItem = cartItems.find(it => it.product.id === p.id);

          return (
            <div 
              key={p.id} 
              className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-emerald-500/80 transition-all duration-300 flex flex-col shadow-xs"
            >
              {/* Product Image Panel */}
              <div 
                className="h-44 bg-stone-50/50 relative overflow-hidden cursor-pointer flex items-center justify-center border-b border-stone-100"
                onClick={() => setActiveProductDetail(p)}
              >
                <img 
                  src={p.image} 
                  alt={prodName} 
                  className="w-full h-full object-cover select-none hover:scale-102 transition duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Promo tags */}
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                  {p.isBestSeller && (
                    <span className="bg-amber-500 text-stone-950 text-[8px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                      {t.bestSeller}
                    </span>
                  )}
                  {p.arrivalsToday && (
                    <span className="bg-emerald-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                      {t.freshSourced}
                    </span>
                  )}
                </div>

                {p.stock <= 5 && p.stock > 0 && (
                  <div className="absolute bottom-2 left-2 right-2 bg-rose-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded text-center">
                    {t.itemsLeft.replace('{{qty}}', p.stock.toString())}
                  </div>
                )}
              </div>

              {/* Product Info Description */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400 block mb-0.5">
                    {p.category}
                  </span>
                  
                  <h3 
                    className="text-stone-900 font-sans font-bold text-sm line-clamp-2 hover:text-emerald-800 transition cursor-pointer mb-1 leading-tight"
                    onClick={() => setActiveProductDetail(p)}
                  >
                    {prodName}
                  </h3>

                  <div className="text-stone-400 text-[10px] font-medium mb-2 block">
                    {prodUnit}
                  </div>

                  <p className="text-stone-500 text-[11px] line-clamp-2 leading-relaxed font-sans mb-3 font-normal">
                    {prodDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-stone-900 font-sans font-extrabold text-sm block leading-none">
                      ₹{p.price}
                    </span>
                  </div>

                  {p.stock === 0 ? (
                    <span className="bg-stone-50 text-stone-400 text-[10px] font-bold py-1.5 px-4 rounded-lg border">
                      {t.outOfStock}
                    </span>
                  ) : matchedCartItem ? (
                    <div className="flex items-center bg-emerald-50 border border-emerald-600 rounded-lg shadow-xs select-none h-8 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(p.id, -1)}
                        className="px-2.5 h-full text-emerald-700 hover:bg-emerald-100 font-extrabold text-sm transition cursor-pointer flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3 text-emerald-700 stroke-[3]" />
                      </button>
                      <span className="font-sans font-black text-xs text-emerald-700 w-4 text-center">
                        {matchedCartItem.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(p.id, 1)}
                        className="px-2.5 h-full text-emerald-700 hover:bg-emerald-100 font-extrabold text-sm transition cursor-pointer flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3 text-emerald-700 stroke-[3]" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAddToCart(p)}
                      className="border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-xs font-black py-1.5 px-5 rounded-lg shadow-2xs transition duration-150 cursor-pointer uppercase tracking-wider h-8 flex items-center justify-center"
                    >
                      {language === 'en' ? 'ADD' : 'చేయి'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FLOAT ACTION FLOATING CART BUBBLE */}
      {cartItems.length > 0 && (
        <button
          type="button"
          onClick={() => setShowCartPanel(true)}
          className="fixed bottom-6 right-6 z-40 bg-emerald-900 hover:bg-emerald-800 text-stone-100 p-4 rounded-full shadow-lg flex items-center gap-2 transition cursor-pointer active:scale-95"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6 text-emerald-300" />
            <span className="absolute -top-2 -right-2 bg-amber-500 text-stone-900 text-xxs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-emerald-900">
              {cartItems.length}
            </span>
          </div>
          <span className="text-xs font-bold font-sans uppercase tracking-wider hidden sm:inline">Checkout Basket</span>
        </button>
      )}

      {/* PRODUCT DETAIL MODAL OVERLAY */}
      {activeProductDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-xl animate-scaleUp">
            {/* Header image details */}
            <div className="relative h-64 bg-stone-100">
              <img 
                src={activeProductDetail.image} 
                alt={language === 'en' ? activeProductDetail.nameEn : activeProductDetail.nameTe} 
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setActiveProductDetail(null)}
                className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70 p-2 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
                  {activeProductDetail.category}
                </span>
                <h3 className="text-2xl font-serif font-bold text-stone-900 mt-2.5">
                  {language === 'en' ? activeProductDetail.nameEn : activeProductDetail.nameTe}
                </h3>
                <div className="flex items-center gap-1.5 text-amber-500 text-xs mt-1">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span className="font-bold text-stone-700">{activeProductDetail.rating}</span>
                  <span className="text-stone-400">• Verified direct-to-grower sourcing</span>
                </div>
              </div>

              {/* Descriptions */}
              <div className="text-stone-600 text-sm leading-relaxed font-sans">
                {language === 'en' ? activeProductDetail.descriptionEn : activeProductDetail.descriptionTe}
              </div>

              {/* Pricing details and Farmer section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-100">
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-mono tracking-wider mb-1">
                    {t.farmerLink}
                  </span>
                  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <User className="w-5 h-5 text-amber-700 shrink-0" />
                    <div>
                      <span className="font-bold text-stone-800 text-xs block">
                        {language === 'en' ? 'Local Sourcing Partner' : 'రైతు భాగస్వామి'}
                      </span>
                      <span className="text-stone-500 text-xxs font-semibold">
                        {t.farmerVillage} {language === 'en' ? 'Guntur Village' : 'చేలో సేకరించబడింది'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sourcing credentials */}
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-mono tracking-wider mb-1">
                    Quality credentials
                  </span>
                  <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 flex items-center gap-2 text-[11px] text-emerald-800 font-bold font-sans">
                    <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t.organicCert}</span>
                  </div>
                </div>
              </div>

              {/* Lab test sheet download */}
              {activeProductDetail.labTested && (
                <div className="bg-stone-50 p-4 border rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-amber-950" />
                    <div>
                      <span className="text-stone-800 text-xs font-bold block">{t.viewCert}</span>
                      <span className="text-stone-400 text-xxs block">Residue-free certified under NPOP norms</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSourcingLabReceipt}
                    className="bg-emerald-900 text-stone-100 hover:bg-emerald-800 text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                  >
                    {t.labDownload}
                  </button>
                </div>
              )}

              {/* Nutrition */}
              <div className="space-y-1">
                <h5 className="text-stone-800 text-xs font-bold uppercase tracking-wider">
                  {t.nutritionalTitle}
                </h5>
                <p className="text-stone-500 text-xs leading-relaxed font-mono">
                  {language === 'en' ? activeProductDetail.nutritionalInfoEn : activeProductDetail.nutritionalInfoTe}
                </p>
              </div>

              {/* Quick Checkout cart toggle */}
              <div className="pt-4 flex justify-between items-center">
                <div className="font-serif">
                  <span className="text-stone-450 text-[10px] block">Total Sourcing price</span>
                  <span className="text-2xl font-bold text-stone-900">₹{activeProductDetail.price} <span className="text-xs text-stone-400">/ {language === 'en' ? activeProductDetail.unitEn : activeProductDetail.unitTe}</span></span>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(activeProductDetail);
                    setActiveProductDetail(null);
                  }}
                  className="bg-emerald-900 text-stone-100 hover:bg-emerald-800 font-bold text-xs py-3.5 px-6 rounded-2xl cursor-pointer shadow-xs whitespace-nowrap"
                >
                  {t.addToCart}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EXPANDABLE SLIDE-OUT CART & CHECKOUT PANEL PANEL */}
      {showCartPanel && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl animate-slideLeft border-l border-stone-200">
            {/* Header of shopping cart */}
            <div className="p-4 bg-emerald-950 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-300" />
                <h3 className="font-serif font-bold text-lg">{t.cartTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCartPanel(false)}
                className="text-stone-300 hover:text-white p-1 rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main content elements */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingCart className="w-12 h-12 text-stone-300 mx-auto mb-2" />
                  <p className="text-stone-500 text-xs">{t.emptyCart}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Cart checklist */}
                  <div className="divide-y divide-stone-100">
                    {cartItems.map((item) => {
                      const name = language === 'en' ? item.product.nameEn : item.product.nameTe;
                      const u = language === 'en' ? item.product.unitEn : item.product.unitTe;
                      return (
                        <div key={item.product.id} className="py-3 flex items-center justify-between gap-3 text-xs font-sans">
                          <img src={item.product.image} alt={name} className="w-10 h-10 object-cover rounded-md border" />
                          <div className="flex-1 min-w-0">
                            <span className="font-bold text-stone-900 block truncate">{name}</span>
                            <span className="text-stone-400 text-[10px] block">₹{item.product.price} / {u}</span>
                          </div>

                          <div className="flex items-center gap-1.5 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.product.id, -1)}
                              className="w-5 h-5 rounded-sm bg-stone-50 text-stone-700 font-bold border flex items-center justify-center cursor-pointer"
                            >
                              -
                            </button>
                            <span className="w-4 text-center font-mono font-bold text-stone-850">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.product.id, 1)}
                              className="w-5 h-5 rounded-sm bg-stone-50 text-stone-700 font-bold border flex items-center justify-center cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Coupon activation box */}
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder={t.couponPlaceholder}
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-250 rounded-lg text-xs font-mono uppercase focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-emerald-900 text-white hover:bg-emerald-800 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
                    >
                      {t.applyBtn}
                    </button>
                  </form>

                  {appliedCoupon && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 font-medium text-xxs flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{t.couponSuccess.replace('{{disc}}', appliedCoupon.discountPercent.toString())}</span>
                    </div>
                  )}

                  {couponError && (
                    <div className="p-2.5 rounded-lg bg-rose-50 text-rose-800 text-xxs flex items-center gap-1.5 border border-rose-150">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      <span>{couponError}</span>
                    </div>
                  )}

                  {/* Pricing break downs */}
                  <div className="bg-stone-50 p-4 rounded-2xl border space-y-2 text-xs">
                    <h5 className="font-bold text-stone-800 uppercase tracking-wider text-[9px] mb-2">{t.summaryTitle}</h5>
                    <div className="flex justify-between font-sans">
                      <span className="text-stone-600">{t.subtotal}</span>
                      <span className="text-stone-800">₹{finance.subtotal}</span>
                    </div>
                    {finance.discount > 0 && (
                      <div className="flex justify-between text-emerald-800 font-semibold font-sans">
                        <span>{t.couponDisc}</span>
                        <span>- ₹{finance.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-600 font-sans">
                      <span>{t.deliveryFee}</span>
                      <span>{finance.deliveryFee === 0 ? 'Free' : `₹${finance.deliveryFee}`}</span>
                    </div>
                    
                    <div className="pt-2 border-t flex justify-between text-sm font-bold text-emerald-950">
                      <span>{t.totalAmt}</span>
                      <span>₹{finance.finalAmount}</span>
                    </div>
                  </div>

                  {/* Checkout Residence inputs */}
                  <form onSubmit={handleCheckoutFormSubmit} className="space-y-3.5 bg-stone-50 p-4 rounded-2xl border text-xs">
                    <h5 className="font-bold text-stone-800 uppercase tracking-wider text-[9px] mb-2">{t.checkoutDetails}</h5>
                    
                    <div>
                      <label className="text-stone-500 font-serif block mb-0.5">{t.nameLabel}</label>
                      <input
                        type="text"
                        required
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="e.g. Dr. G. Srinivas Goud"
                        className="w-full p-2 bg-white border rounded-lg text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-stone-500 font-serif block mb-0.5">{t.phoneLabel}</label>
                      <input
                        type="text"
                        required
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. +91 98480"
                        className="w-full p-2 bg-white border rounded-lg text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-stone-500 font-serif block mb-0.5">{t.emailLabel}</label>
                      <input
                        type="email"
                        value={custEmail}
                        onChange={(e) => setCustEmail(e.target.value)}
                        placeholder="e.g. srinivas@gmail.com"
                        className="w-full p-2 bg-white border rounded-lg text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-stone-500 font-serif block mb-0.5">{t.addressLabel}</label>
                      <textarea
                        required
                        rows={2}
                        value={custAddress}
                        onChange={(e) => setCustAddress(e.target.value)}
                        placeholder="Flat No, Apartment, Street name"
                        className="w-full p-2 bg-white border rounded-lg text-xs resize-none"
                      />
                    </div>

                    {/* Zone selector */}
                    <div>
                      <label className="text-stone-500 font-serif block mb-1">{t.pinOption}</label>
                      <select
                        value={custPin}
                        onChange={(e) => setCustPin(e.target.value)}
                        className="w-full p-2 bg-white border rounded-lg text-xs"
                      >
                        {deliveryZonesList.map((z) => (
                          <option key={z.pin} value={z.pin}>
                            {z.pin} - {language === 'en' ? z.areaEn : z.areaTe}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Pay Methods */}
                    <div className="space-y-1.5 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer font-sans text-stone-600">
                        <input
                          type="radio"
                          name="payMethod"
                          checked={payMethod === 'cod'}
                          onChange={() => setPayMethod('cod')}
                        />
                        <span>{t.payOptCod}</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer font-sans text-stone-600">
                        <input
                          type="radio"
                          name="payMethod"
                          checked={payMethod === 'upi'}
                          onChange={() => setPayMethod('upi')}
                        />
                        <span>{t.payOptUpi}</span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isOrdering}
                      className="w-full bg-emerald-900 hover:bg-emerald-800 text-stone-100 font-bold py-3 rounded-xl uppercase tracking-wider mt-4 cursor-pointer text-center text-xs"
                    >
                      {isOrdering ? 'Harvest Sourcing Initiated...' : t.placeBtn}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SIMULATED UPI QR OVERLAY CHECKOUT MODAL */}
      {showUpiQR && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white p-6 md:p-8 rounded-3xl border max-w-sm w-full shadow-2xl space-y-6 text-center text-stone-800 font-sans text-xs">
            <div>
              <h4 className="font-serif font-bold text-stone-900 text-lg">
                {t.upiHeader}
              </h4>
              <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                {t.upiSub}
              </p>
            </div>

            {/* Generated clean mercantile looking UPI QR code mockup */}
            <div className="border border-stone-200 p-4 bg-stone-50/55 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center relative">
              <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] text-emerald-950">
                {/* Visual mock up of QR code squares */}
                <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="10" y="10" width="15" height="15" fill="currentColor" />
                <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="75" y="10" width="15" height="15" fill="currentColor" />
                <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="10" y="75" width="15" height="15" fill="currentColor" />
                {/* Complex looking dots representing payload */}
                <rect x="35" y="35" width="10" height="10" fill="currentColor" />
                <rect x="55" y="35" width="15" height="5" fill="currentColor" />
                <rect x="35" y="55" width="5" height="15" fill="currentColor" />
                <rect x="55" y="55" width="15" height="15" fill="currentColor" />
                <rect x="45" y="75" width="15" height="5" fill="currentColor" />
                <rect x="75" y="45" width="5" height="15" fill="currentColor" />
              </svg>
              <div className="absolute inset-x-0 bottom-1 font-mono text-[9px] text-emerald-800 font-bold bg-white mx-6 py-0.5 rounded-sm border">
                UPI ID: annapurna@ybl
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-xl inline-block text-[11px] font-bold text-stone-700">
              Total Payable: <span className="text-emerald-900 font-black">₹{finance.finalAmount}</span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowUpiQR(false)}
                className="flex-1 py-2 rounded-lg font-bold border text-stone-600 hover:bg-stone-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={completeOrderPlacement}
                className="flex-1 bg-emerald-900 hover:bg-emerald-800 text-stone-100 py-2 rounded-lg font-bold transition cursor-pointer shadow-xs"
              >
                {t.upiConfirmBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
