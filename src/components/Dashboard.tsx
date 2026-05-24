import React, { useState } from 'react';
import { Language, Product, Order, CouponCode } from '../types';
import { productsList, couponCodesList, deliveryZonesList } from '../data/appData';
import { 
  BarChart, ListOrdered, Users, Ticket, 
  Truck, PlusCircle, LayoutDashboard, Pencil, 
  Trash2, ShieldAlert, Sparkles, MessageSquare,
  Upload, Image as ImageIcon, X
} from 'lucide-react';

interface DashboardProps {
  language: Language;
  products: Product[];
  orders: Order[];
  coupons: CouponCode[];
  onUpdateProducts: (products: Product[]) => void;
  onUpdateOrders: (orders: Order[]) => void;
  onUpdateCoupons: (coupons: CouponCode[]) => void;
}

export default function Dashboard({
  language,
  products,
  orders,
  coupons,
  onUpdateProducts,
  onUpdateOrders,
  onUpdateCoupons
}: DashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'products' | 'orders' | 'coupons' | 'whatsapp'>('analytics');
  
  // States for adding a new product
  const [newProdNameEn, setNewProdNameEn] = useState('');
  const [newProdNameTe, setNewProdNameTe] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Fruits & Vegetables');
  const [newProdPrice, setNewProdPrice] = useState(100);
  const [newProdUnitEn, setNewProdUnitEn] = useState('1 kg');
  const [newProdUnitTe, setNewProdUnitTe] = useState('1 కేజీ');
  const [newProdStock, setNewProdStock] = useState(50);
  const [newProdImg, setNewProdImg] = useState('https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400');
  const [newProdDescEn, setNewProdDescEn] = useState('');
  const [newProdDescTe, setNewProdDescTe] = useState('');
  const [newProdFarmer, setNewProdFarmer] = useState('f4');

  // Interactive Sourcing Image Drag & Drop plus Preset carriers states
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const PRESET_IMAGES = [
    { label: '🌾 Grains', url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400' },
    { label: '🫘 Pulses', url: 'https://images.unsplash.com/photo-1547058886-f40294344917?auto=format&fit=crop&q=80&w=400' },
    { label: '🧴 Oils', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400' },
    { label: '🌶️ Spices', url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=400' },
    { label: '🥭 Fruits', url: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=400' },
    { label: '🥦 Greens & Veg', url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400' },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleFileRead = (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setNewProdImg(event.target.result as string);
        setUploadedFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileRead(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileRead(e.target.files[0]);
    }
  };

  const handleClearImage = () => {
    setNewProdImg('');
    setUploadedFileName(null);
  };

  // States for Coupon Editor
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDisc, setNewCouponDisc] = useState(15);
  const [newCouponDescEn, setNewCouponDescEn] = useState('');
  const [newCouponDescTe, setNewCouponDescTe] = useState('');

  // Sourcing WhatsApp Template Text state
  const [whatsappTemplate, setWhatsappTemplate] = useState('Namaste {{customer}}, your Annapurna Organic order worth ₹{{total}} is out for delivery with dry partner {{rider}}! Grown and sourced with love from Farmer {{farmer}}.');

  // Simulated metrics
  const totalSpend = orders.reduce((acc, order) => acc + order.finalAmount, 0);
  const itemsSourcedCount = orders.reduce((acc, order) => acc + order.items.reduce((sum, item) => sum + item.quantity, 0), 0);
  const repeatRatio = orders.length > 0 ? 82 : 0; // Simulated high organic retention
  
  // Sourcing category share (Simulated)
  const categorySales = [
    { label: 'Rice/Grains', share: 38, revenue: Math.round(totalSpend * 0.38), color: '#064e3b' },
    { label: 'Oils', share: 22, revenue: Math.round(totalSpend * 0.22), color: '#047857' },
    { label: 'Veg/Greens', share: 20, revenue: Math.round(totalSpend * 0.20), color: '#10b981' },
    { label: 'Spices', share: 12, revenue: Math.round(totalSpend * 0.12), color: '#f59e0b' },
    { label: 'Snacks/Drys', share: 8, revenue: Math.round(totalSpend * 0.08), color: '#d97706' }
  ];

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdNameEn || !newProdNameTe) return;

    const added: Product = {
      id: `p-${Date.now()}`,
      nameEn: newProdNameEn,
      nameTe: newProdNameTe,
      category: newProdCategory,
      price: Number(newProdPrice),
      unitEn: newProdUnitEn,
      unitTe: newProdUnitTe,
      rating: 4.8,
      image: newProdImg,
      descriptionEn: newProdDescEn || 'Direct organic harvest. Premium grade, certified non-pesticide.',
      descriptionTe: newProdDescTe || 'వ్యవసాయ పొలాల నుండి సేంద్రీయంగా సేకరించబడినది, కల్తీ లేని నాణ్యత.',
      isBestSeller: false,
      stock: Number(newProdStock),
      farmerId: newProdFarmer,
      arrivalsToday: true,
      labTested: true,
      nutritionalInfoEn: 'Rich in fiber and active enzymes.',
      nutritionalInfoTe: 'పీచుపదార్థాలు మరియు విటమిన్లు సమృద్ధిగా ఉంటాయి.'
    };

    onUpdateProducts([added, ...products]);
    
    // Clear state
    setNewProdNameEn('');
    setNewProdNameTe('');
    setNewProdDescEn('');
    setNewProdDescTe('');
    setNewProdImg('https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400');
    setUploadedFileName(null);
    alert('Product added successfully to live catalog!');
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;

    const added: CouponCode = {
      code: newCouponCode.toUpperCase(),
      discountPercent: Number(newCouponDisc),
      descriptionEn: newCouponDescEn || `Get ${newCouponDisc}% off on your next purchase!`,
      descriptionTe: newCouponDescTe || `మీ కొనుగోలుపై ${newCouponDisc}% ప్రత్యేక సమ్మతించిన రాయితీ!`
    };

    onUpdateCoupons([...coupons, added]);
    setNewCouponCode('');
    setNewCouponDescEn('');
    setNewCouponDescTe('');
    alert(`Coupon ${added.code} created and live!`);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Delete this product?')) {
      onUpdateProducts(products.filter(p => p.id !== id));
    }
  };

  const handleUpdateStock = (id: string, amount: number) => {
    onUpdateProducts(products.map(p => {
      if (p.id === id) {
        const target = p.stock + amount;
        return { ...p, stock: target < 0 ? 0 : target };
      }
      return p;
    }));
  };

  const handleToggleArrival = (id: string) => {
    onUpdateProducts(products.map(p => {
      if (p.id === id) {
        return { ...p, arrivalsToday: !p.arrivalsToday };
      }
      return p;
    }));
  };

  const handleAssignRider = (orderId: string, riderName: string) => {
    const matchedZone = deliveryZonesList.find(z => z.assignedDeliveryBoy === riderName);
    onUpdateOrders(orders.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          deliveryBoyName: riderName,
          deliveryBoyPhone: matchedZone?.deliveryBoyPhone || '+91 98480 22334'
        };
      }
      return o;
    }));
  };

  const handleUpdateOrderStatus = (orderId: string, currentStatus: string) => {
    const statusCycle: ('pending' | 'packed' | 'shipping' | 'delivered')[] = ['pending', 'packed', 'shipping', 'delivered'];
    const currIdx = statusCycle.indexOf(currentStatus as any);
    const nextIdx = (currIdx + 1) % statusCycle.length;
    const nextStatus = statusCycle[nextIdx];

    onUpdateOrders(orders.map(o => {
      if (o.id === orderId) {
        // Build updated tracking steps
        const updatedSteps = o.trackingSteps.map(step => {
          if (step.status === nextStatus) {
            return { ...step, active: true, done: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
          }
          if (step.status === currentStatus) {
            return { ...step, active: false, done: true };
          }
          return step;
        });
        return { ...o, status: nextStatus, trackingSteps: updatedSteps };
      }
      return o;
    }));
  };

  const handleTriggerNotify = (order: Order) => {
    let text = whatsappTemplate
      .replace('{{customer}}', order.customerName)
      .replace('{{total}}', order.finalAmount.toString())
      .replace('{{rider}}', order.deliveryBoyName || 'Satish')
      .replace('{{farmer}}', 'Rama Rao');
      
    const phone = order.customerPhone.replace(/\D/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="bg-stone-50 border border-stone-200 rounded-3xl p-6 md:p-8 my-6" id="admin-analytics-dashboard">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-6 border-b border-stone-200 mb-6">
        <div>
          <span className="bg-amber-100 text-amber-950 text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider font-mono">
            Control Room
          </span>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mt-2 flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-emerald-800" />
            Annapurna Business Portal
          </h2>
        </div>

        {/* Sub-tabs buttons */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setActiveSubTab('analytics')}
            className={`py-2 px-3.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'analytics' ? 'bg-emerald-900 text-stone-100' : 'bg-white border text-stone-600 hover:bg-stone-100'
            }`}
          >
            <BarChart className="w-4 h-4" /> Reports
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('products')}
            className={`py-2 px-3.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'products' ? 'bg-emerald-900 text-stone-100' : 'bg-white border text-stone-600 hover:bg-stone-100'
            }`}
          >
            <PlusCircle className="w-4 h-4" /> Products
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('orders')}
            className={`py-2 px-3.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'orders' ? 'bg-emerald-900 text-stone-100' : 'bg-white border text-stone-600 hover:bg-stone-100'
            }`}
          >
            <ListOrdered className="w-4 h-4" /> Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('coupons')}
            className={`py-2 px-3.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'coupons' ? 'bg-emerald-900 text-stone-100' : 'bg-white border text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Ticket className="w-4 h-4" /> Coupons
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('whatsapp')}
            className={`py-2 px-3.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
              activeSubTab === 'whatsapp' ? 'bg-emerald-900 text-stone-100' : 'bg-white border text-stone-600 hover:bg-stone-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> SMS Notifications
          </button>
        </div>
      </div>

      {/* RENDER ANALYTICS REPORTS */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-6">
          {/* Key Metric Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-stone-200">
              <span className="text-stone-400 text-[10px] uppercase font-mono tracking-wider">Gross Sourced Revenue</span>
              <span className="text-2xl font-bold block text-emerald-950 mt-1">₹{totalSpend.toLocaleString()}</span>
              <span className="text-[10px] text-emerald-700 font-sans font-medium mt-1 block">↑ 16.2% vs previous week</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-stone-200">
              <span className="text-stone-400 text-[10px] uppercase font-mono tracking-wider">Order Count</span>
              <span className="text-2xl font-bold block text-emerald-950 mt-1">{orders.length}</span>
              <span className="text-[10px] text-stone-500 font-sans mt-1 block">Across Hyderabad & AP districts</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-stone-200">
              <span className="text-stone-400 text-[10px] uppercase font-mono tracking-wider">Grains & Items Sourced</span>
              <span className="text-2xl font-bold block text-emerald-950 mt-1">{itemsSourcedCount} Units</span>
              <span className="text-[10px] text-emerald-800 font-bold mt-1 block">Daily Fresh Sourcing Succeeded</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-stone-200">
              <span className="text-stone-400 text-[10px] uppercase font-mono tracking-wider">Customer Repeat Rate</span>
              <span className="text-2xl font-bold block text-emerald-950 mt-1">{repeatRatio}%</span>
              <span className="text-[10px] text-amber-700 font-sans font-bold mt-1 block">Extreme Organic Sourcing Loyalty</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Visual Bento category distribution chart using custom SVG to avoid charts breakdown */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 lg:col-span-2">
              <h4 className="font-serif font-bold text-stone-900 text-base mb-4">
                Sourcing Category Share & Valuation (Aesthetic SVG Render)
              </h4>
              
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* SVG Pie Chart */}
                <div className="relative w-40 h-40 shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    {/* Ring calculations based on category percentages */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="15" />
                    
                    {/* Rice/Grains (38% -> dasharray="95.5 155.5") */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#064e3b" strokeWidth="16" strokeDasharray="95.5 155.5" strokeDashoffset="0" />
                    
                    {/* Oils (22% -> dasharray="55.3 195.7", offset="-95.5") */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#047857" strokeWidth="16" strokeDasharray="55.3 195.7" strokeDashoffset="-95.5" />
                    
                    {/* Vegetables (20% -> dasharray="50.2 200.8", offset="-150.8") */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="16" strokeDasharray="50.2 200.8" strokeDashoffset="-150.8" />
                    
                    {/* Spices (12% -> dasharray="30.1 220.9", offset="-201.0") */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f59e0b" strokeWidth="16" strokeDasharray="30.1 220.9" strokeDashoffset="-201" />

                    {/* Snacks (8% -> dasharray="20.1 230.9", offset="-231.1") */}
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#d97706" strokeWidth="16" strokeDasharray="20.1 230.9" strokeDashoffset="-231" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col justify-center items-center">
                    <span className="text-xl font-bold font-serif text-emerald-950">100%</span>
                    <span className="text-[10px] text-stone-400 font-mono">Organic</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3 w-full">
                  {categorySales.map((cat, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                        <span className="font-sans text-stone-600">{cat.label} ({cat.share}%)</span>
                      </div>
                      <span className="font-bold text-stone-800">₹{cat.revenue.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick trust metrics panel */}
            <div className="bg-emerald-950 text-emerald-50 p-6 rounded-3xl border border-emerald-900 flex flex-col justify-between">
              <div>
                <span className="bg-emerald-800 text-emerald-200 text-[9px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider font-mono">
                  Sourcing Quality Guarantee
                </span>
                <h4 className="text-xl font-serif text-amber-100 font-bold mt-3 mb-2">
                  Zero chemical residue certificate logs passed
                </h4>
                <p className="text-emerald-300 text-xs leading-relaxed font-sans">
                  The Guntur testing lab logs certified 0% glyphosate traces in batch Ann-2605. Direct traceability details are published live under each checkout module.
                </p>
              </div>

              <div className="pt-6 border-t border-emerald-900 mt-6 flex justify-between items-center text-xs font-mono text-emerald-400">
                <span>FSSAI PACKER ACTIVE</span>
                <span className="text-white">● OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT INVENTORY SUBTAB */}
      {activeSubTab === 'products' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Add a new product form */}
          <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base mb-2">
              Log Today's Farm Arrival (Add Product)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Product Name (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Organic Guava"
                  value={newProdNameEn}
                  onChange={(e) => setNewProdNameEn(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Product Name (Telugu)</label>
                <input
                  type="text"
                  required
                  placeholder="ఉదా. ఆర్గానిక్ జామకాయ్"
                  value={newProdNameTe}
                  onChange={(e) => setNewProdNameTe(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Category</label>
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                >
                  <option value="Rice & Millets">Rice & Millets</option>
                  <option value="Pulses">Pulses</option>
                  <option value="Cold-Pressed Oils">Cold-Pressed Oils</option>
                  <option value="Spices">Spices</option>
                  <option value="Dry Fruits">Dry Fruits</option>
                  <option value="Fruits & Vegetables">Fruits & Vegetables</option>
                  <option value="Organic Snacks">Organic Snacks</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Price (Rupees)</label>
                <input
                  type="number"
                  required
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(Number(e.target.value))}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Unit Weight (English)</label>
                <input
                  type="text"
                  required
                  value={newProdUnitEn}
                  onChange={(e) => setNewProdUnitEn(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Unit Weight (Telugu)</label>
                <input
                  type="text"
                  required
                  value={newProdUnitTe}
                  onChange={(e) => setNewProdUnitTe(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Core Sourcing Farmer</label>
                <select
                  value={newProdFarmer}
                  onChange={(e) => setNewProdFarmer(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs text-stone-800"
                >
                  <option value="f1">Rama Rao (Rice/Millets)</option>
                  <option value="f2">Lakshmi Devi (Pulses)</option>
                  <option value="f3">Venkat Reddy (Oils)</option>
                  <option value="f4">P. Satyam (Greens/Veg)</option>
                  <option value="f5">T. Kavitha (Turmeric/Spices)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Initial Stock Level</label>
                <input
                  type="number"
                  required
                  value={newProdStock}
                  onChange={(e) => setNewProdStock(Number(e.target.value))}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs"
                />
              </div>
              <div className="md:col-span-2 lg:col-span-3 border-t border-dashed border-stone-200 pt-3">
                <label className="text-[11px] uppercase font-black tracking-wider text-emerald-850 block mb-2 flex items-center justify-between">
                  <span>📷 Product Photo / Image Sourcing</span>
                  <span className="text-[9px] text-stone-500 font-mono normal-case">Supports drag & drop, file uploads, or high-definition presets</span>
                </label>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Dropzone area */}
                  <div className="lg:col-span-2">
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all flex flex-col items-center justify-center cursor-pointer min-h-[160px] ${
                        dragActive 
                          ? 'border-emerald-600 bg-emerald-50/40 translate-y-[-2px] scale-[0.99]' 
                          : 'border-stone-300 hover:border-emerald-600 bg-stone-50/30'
                      }`}
                      id="product-photo-dropzone"
                    >
                      <input
                        type="file"
                        id="image-file-input"
                        accept="image/*"
                        onChange={handleFileInputChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      
                      <div className="space-y-2 pointer-events-none">
                        <div className="mx-auto w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                          <Upload className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-bold text-stone-700">
                          Drag and drop your product photo here, or <span className="text-emerald-700 underline">browse files</span>
                        </p>
                        <p className="text-[10px] text-stone-400 font-mono">
                          PNG, JPG, JPEG, WEBP or GIF formats supported
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Preview and presets panel */}
                  <div className="space-y-4">
                    {/* Live preview */}
                    <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-start gap-3.5 relative min-h-[96px] justify-between">
                      <div className="flex items-center gap-3">
                        {newProdImg ? (
                          <div className="relative group shrink-0 w-16 h-16 rounded-xl overflow-hidden border">
                            <img 
                              src={newProdImg} 
                              alt="Uploaded product preview" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-xl border border-dashed border-stone-350 bg-stone-100 flex items-center justify-center shrink-0">
                            <ImageIcon className="w-6 h-6 text-stone-400" />
                          </div>
                        )}
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-mono text-stone-400 block">Preview Screen</span>
                          <span className="text-xs font-bold text-stone-800 line-clamp-1 block">
                            {uploadedFileName ? uploadedFileName : (newProdImg && newProdImg.startsWith('data:') ? 'Custom Uploaded Base64 Photo' : 'Preset Stock Photo Active')}
                          </span>
                          {newProdImg && (
                            <span className="text-[9px] font-mono text-emerald-700 font-semibold block mt-1">
                              ✓ Ready in memory ({newProdImg.slice(0, 15)}...)
                            </span>
                          )}
                        </div>
                      </div>

                      {newProdImg && (
                        <button
                          type="button"
                          onClick={handleClearImage}
                          className="p-1 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-600 transition cursor-pointer select-none animate-fadeIn"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* Stock Presets selection items */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-black uppercase text-stone-400 tracking-wider block">
                        Quick-Apply Farm Presets:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {PRESET_IMAGES.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setNewProdImg(preset.url);
                              setUploadedFileName(null);
                            }}
                            className={`px-2 py-1 text-[10px] font-bold rounded-lg border transition cursor-pointer select-none ${
                              newProdImg === preset.url 
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 shadow-xs' 
                                : 'bg-white text-stone-600 hover:bg-stone-50 border-stone-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct image input backup row */}
                <div className="mt-3 bg-stone-50 rounded-xl p-3 border border-stone-150 flex items-center gap-4 text-xs">
                  <span className="text-[10px] font-bold text-stone-500 font-mono uppercase tracking-wider shrink-0">Custom URL Matcher:</span>
                  <input
                    type="text"
                    value={newProdImg}
                    onChange={(e) => {
                      setNewProdImg(e.target.value);
                      setUploadedFileName(null);
                    }}
                    placeholder="Alternatively, enter online image URL (e.g. https://...)"
                    className="flex-grow p-1.5 bg-white border border-stone-200 rounded-lg text-xs font-mono font-medium focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <textarea
                  placeholder="Enter detailed English description"
                  value={newProdDescEn}
                  onChange={(e) => setNewProdDescEn(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs h-16 resize-none"
                />
              </div>
              <div>
                <textarea
                  placeholder="తెలుగు వివరణ రాయండి"
                  value={newProdDescTe}
                  onChange={(e) => setNewProdDescTe(e.target.value)}
                  className="w-full p-2 bg-stone-50 border rounded-lg text-xs h-16 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-emerald-900 text-white font-bold text-xs py-2 px-6 rounded-lg float-right cursor-pointer shadow-xs"
            >
              Add Product to Live Catalog
            </button>
            <div className="clear-both" />
          </form>

          {/* Catalog inventory manager list */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
            <h4 className="p-4 bg-stone-50 border-b font-semibold text-stone-800 text-xs md:text-sm">
              Current Live Product Catalog & Stock Controls
            </h4>
            <div className="divide-y divide-stone-100 max-h-96 overflow-y-auto">
              {products.map((p) => (
                <div key={p.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-sans">
                  <div className="flex items-center gap-3 w-full md:w-1/3">
                    <img src={p.image} alt={p.nameEn} className="w-10 h-10 object-cover rounded-md shrink-0 border" />
                    <div>
                      <span className="font-bold text-stone-900 block">{p.nameEn}</span>
                      <span className="text-stone-400 text-[10px] block">{p.category} | ₹{p.price} per {p.unitEn}</span>
                    </div>
                  </div>

                  {/* Stock control counters */}
                  <div className="flex items-center gap-2">
                    <span className="text-stone-500 font-mono tracking-wider">Stock:</span>
                    <button
                      type="button"
                      onClick={() => handleUpdateStock(p.id, -5)}
                      className="w-6 h-6 rounded-sm bg-stone-100 border text-stone-700 font-bold flex items-center justify-center cursor-pointer"
                    >
                      -
                    </button>
                    <span className={`w-12 text-center font-mono font-bold ${p.stock < 10 ? 'text-rose-600' : 'text-emerald-900'}`}>
                      {p.stock}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateStock(p.id, 5)}
                      className="w-6 h-6 rounded-sm bg-stone-100 border text-stone-700 font-bold flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Arrivals Today toggle */}
                  <div className="flex items-center gap-2">
                    <span className="text-stone-500 font-mono text-[9px] uppercase">Today Sourced:</span>
                    <button
                      type="button"
                      onClick={() => handleToggleArrival(p.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                        p.arrivalsToday 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-stone-100 text-stone-400'
                      }`}
                    >
                      {p.arrivalsToday ? 'Yes (Fresh)' : 'Standard'}
                    </button>
                  </div>

                  {/* Delete button */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id)}
                      className="text-stone-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RENDER ACTIVE CUSTOMER ORDERS SUBTAB */}
      {activeSubTab === 'orders' && (
        <div className="space-y-6 animate-fadeIn">
          {orders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
              <ListOrdered className="w-12 h-12 text-stone-300 mx-auto mb-2" />
              <p className="text-stone-500 text-xs">No customer orders recorded yet. Complete checkouts inside Shop to test live dispatch flows.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const currentStatusLabel = {
                  pending: 'Pending Harvest Sourcing',
                  packed: 'Hygienically Packed',
                  shipping: 'Out For Sourcing Delivery',
                  delivered: 'Arrived Safe & Completed'
                }[order.status];

                const statusColor = {
                  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
                  packed: 'bg-blue-100 text-blue-800 border-blue-200',
                  shipping: 'bg-indigo-100 text-indigo-800 border-indigo-200',
                  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200'
                }[order.status];

                return (
                  <div key={order.id} className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4 font-sans text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b">
                      <div>
                        <span className="text-stone-400 font-mono text-[10px] block">REF: <span className="font-bold text-stone-800">{order.id}</span></span>
                        <h4 className="text-stone-950 font-bold text-sm mt-0.5">{order.customerName} | {order.customerPhone}</h4>
                        <p className="text-stone-400 text-[10px]">{order.address} (PIN: {order.pinCode})</p>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-sm uppercase tracking-wider border ${statusColor}`}>
                          {currentStatusLabel}
                        </span>
                        <span className="text-emerald-950 font-bold text-sm">₹{order.finalAmount}</span>
                      </div>
                    </div>

                    {/* Sourced Items breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 space-y-1">
                        <span className="text-stone-400 uppercase font-mono tracking-wider text-[9px]">Sourced Item Basket:</span>
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-stone-600 font-sans border-b border-dashed pb-1">
                            <span>{language === 'en' ? it.product.nameEn : it.product.nameTe} × {it.quantity}</span>
                            <span className="font-semibold text-stone-800">₹{it.product.price * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Driver & Notify Tools */}
                      <div className="space-y-3.5 bg-stone-50 p-4 rounded-xl border">
                        <div>
                          <label className="text-stone-400 font-mono text-[9px] uppercase tracking-wider block mb-1.5">Assign Local Driver</label>
                          <select
                            value={order.deliveryBoyName || ''}
                            onChange={(e) => handleAssignRider(order.id, e.target.value)}
                            className="w-full p-2 bg-white border rounded`lg"
                          >
                            <option value="">-- Click to Select driver --</option>
                            <option value="Ravi Kumar">Ravi Kumar (+91 98480)</option>
                            <option value="Suresh Raju">Suresh Raju (+91 99890)</option>
                            <option value="Satish Goud">Satish Goud (+91 91770)</option>
                            <option value="Prasad Rao">Prasad Rao (+91 81420)</option>
                          </select>
                        </div>

                        {/* Advance Pipeline Status */}
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdateOrderStatus(order.id, order.status)}
                            className="flex-1 bg-emerald-900 hover:bg-emerald-800 text-stone-100 py-2 rounded-lg font-bold transition shadow-xs cursor-pointer text-center"
                          >
                            Next State
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => handleTriggerNotify(order)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> SMS Driver
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* RENDER COUPON CODES MANAGER */}
      {activeSubTab === 'coupons' && (
        <div className="space-y-6 animate-fadeIn">
          <form onSubmit={handleAddCoupon} className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base mb-2">
              Create New Promo / Coupon Code
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Coupon Text (Uppercase)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MONSOON25"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.replace(/\s+/g, ''))}
                  className="w-full p-2.5 bg-stone-50 border rounded-lg font-mono font-bold text-stone-800 uppercase"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono text-stone-400 block mb-1">Discount Percent (%)</label>
                <input
                  type="number"
                  required
                  value={newCouponDisc}
                  onChange={(e) => setNewCouponDisc(Number(e.target.value))}
                  className="w-full p-2.5 bg-stone-50 border rounded-lg font-mono font-bold text-stone-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div>
                <textarea
                  placeholder="Enter detailed English discount label"
                  value={newCouponDescEn}
                  onChange={(e) => setNewCouponDescEn(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border rounded-lg h-16 resize-none"
                />
              </div>
              <div>
                <textarea
                  placeholder="తగ్గింపును తెలిపే తెలుగు వివరణ రాయండి"
                  value={newCouponDescTe}
                  onChange={(e) => setNewCouponDescTe(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border rounded-lg h-16 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-emerald-900 text-white font-bold text-xs py-2 px-6 rounded-lg float-right cursor-pointer"
            >
              Issue Active Promo Code
            </button>
            <div className="clear-both" />
          </form>

          {/* List of active promo codes */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
            <h4 className="p-4 bg-stone-50 border-b font-semibold text-stone-800 text-xs md:text-sm">
              Currently Active Promo Coupons
            </h4>
            <div className="divide-y divide-stone-100 font-sans text-xs">
              {coupons.map((c) => (
                <div key={c.code} className="p-4 flex justify-between items-center bg-white">
                  <div>
                    <span className="font-mono font-bold text-sm text-emerald-950 bg-stone-100 border px-2.5 py-0.5 rounded-md inline-block mr-2">
                      {c.code}
                    </span>
                    <span className="text-emerald-800 font-bold">({c.discountPercent}% Off)</span>
                    <p className="text-stone-500 text-[10px] mt-1">
                      {language === 'en' ? c.descriptionEn : c.descriptionTe}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onUpdateCoupons(coupons.filter(cop => cop.code !== c.code))}
                    className="text-stone-400 hover:text-rose-600 p-2 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RENDER DIGITAL NOTIFICATIONS EDITOR */}
      {activeSubTab === 'whatsapp' && (
        <div className="space-y-6 animate-fadeIn text-stone-800 text-xs font-sans">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base mb-1">
              WhatsApp / SMS Order Notification Customizer
            </h3>
            <p className="text-stone-500 text-xs">
              Administrators can define and test custom notifications template. Use markers <span className="font-mono text-emerald-800 font-bold bg-stone-100 px-1 py-0.5 rouded">{"{{customer}}"}</span>, <span className="font-mono text-emerald-800 font-bold bg-stone-100 px-1 py-0.5 rouded">{"{{total}}"}</span>, <span className="font-mono text-emerald-800 font-bold bg-stone-100 px-1 py-0.5 rouded">{"{{rider}}"}</span> and <span className="font-mono text-emerald-800 font-bold bg-stone-100 px-1 py-0.5 rouded">{"{{farmer}}"}</span>.
            </p>

            <textarea
              required
              rows={4}
              value={whatsappTemplate}
              onChange={(e) => setWhatsappTemplate(e.target.value)}
              className="w-full p-3 bg-stone-50 border rounded-lg text-xs leading-relaxed font-sans font-medium"
            />

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-2.5 text-xs text-stone-600">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Testing templates redirects safely to public chat links to verify communication formats flawlessly without billing.
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
