import React, { useState, useEffect } from 'react';
import { Language, Order, DeliveryZone } from '../types';
import { deliveryZonesList } from '../data/appData';
import { MapPin, CheckCircle, XCircle, Truck, Phone, MessageSquare, Timer, ShieldAlert } from 'lucide-react';

interface DeliveryTrackerProps {
  language: Language;
  currentOrder: Order | null;
  onSimulateProgress?: () => void;
}

export default function DeliveryTracker({ language, currentOrder, onSimulateProgress }: DeliveryTrackerProps) {
  const [pinInput, setPinInput] = useState('');
  const [checkedZone, setCheckedZone] = useState<DeliveryZone | null>(null);
  const [checkTriggered, setCheckTriggered] = useState(false);

  const t = {
    en: {
      checkTitle: 'Express Delivery Area Checker',
      checkSubtitle: 'To maintain pristine farm freshness, we deliver within 2-4 hours inside Hyderabad, Vijayawada, and Visakhapatnam premium zones.',
      placeholder: 'Enter 6-digit PIN code (e.g., 500081, 500032)',
      checkBtn: 'Verify PIN Code',
      deliverableMsg: 'Yes! We deliver here.',
      undeliverableMsg: 'We are expanding to this zone soon!',
      undeliverableDesc: 'To ensure fruits and greens do not wilt during transit, we only operature within our express courier radiuses. Enter your email in our newsletter so we alert you when we launch near you!',
      assignedPartner: 'Assigned Direct Courier partner',
      estTime: 'Guaranteed Sourcing & Transit Time',
      whatsappBtn: 'WhatsApp Driver',
      callBtn: 'Call Driver',
      orderTrack: 'Live Freshness Sourcing Tracker',
      orderNo: 'Order Reference',
      items: 'Items Sourced',
      simulateBtn: 'Advance Sourcing Pipeline (Simulate)',
      safetyTitle: 'Zero-Chemical Delivery Safety Guidelines',
      safetyDesc: 'All dispatch items are packed in chemical-free sanitised zones. Grains are packed in native bags and vegetables are sprayed with ozone purified water prior to dispatch.'
    },
    te: {
      checkTitle: 'మీ ప్రాంతానికి డెలివరీ ఉందో లేదో సరిచూసుకోండి',
      checkSubtitle: 'తాజా తోటకూరలు మరియు పండ్లను పాడైపోకుండా 2-4 గంటల్లోనే హైదరాబాద్, విజయవాడ, విశాఖపట్నంలలో డెలివరీ చేస్తాము.',
      placeholder: '6-అంకెల పిన్ కోడ్ నమోదు చేయండి (उदा. 500081)',
      checkBtn: 'పిన్ కోడ్ వెరిఫై చేయి',
      deliverableMsg: 'అవును! మీ ప్రాంతానికి డెలివరీ అందుబాటులో ఉంది.',
      undeliverableMsg: 'త్వరలోనే మీ ప్రాంతానికి సేవలు విస్తరిస్తున్నాము!',
      undeliverableDesc: 'కూరగాయలు మరియు పొలం తాజా దినుసులు పాడవకుండా ఉండే పరిమిత దూరం లోనే సేవలు అందిస్తున్నాము. మాకు మెయిల్ చేయండి, మేము లాంచ్ అయినప్పుడు మీకు అప్డేట్ ఇస్తాము!',
      assignedPartner: 'నియమించబడిన డెలివరీ భాగస్వామి',
      estTime: 'అంచనా వేయబడిన డెలివరీ సమయం',
      whatsappBtn: 'వాట్సాప్ ద్వారా సంప్రదించండి',
      callBtn: 'డ్రైవర్‌ను కాల్ చేయి',
      orderTrack: 'లైవ్ ఆర్డర్ గమనం & తాజాదనపు ట్రాకర్',
      orderNo: 'ఆర్డర్ నంబర్',
      items: 'సేకరించిన వస్తువులు',
      simulateBtn: 'గమనం పెంచు (సిమ్యులేషన్)',
      safetyTitle: 'రసాయన రహిత డెలివరీ జాగ్రత్తలు',
      safetyDesc: 'మా డెలివరీ వాహనాలు కాలుష్య రహితంగా సానిటైజ్ చేయబడతాయి. ధాన్యాలు కాటన్ బస్తాలలో, ఆకుకూరలు చల్లని ఓజోన్ వాటర్ పిచికారీతో రక్షించబడతాయి.'
    }
  }[language];

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const pin = pinInput.trim();
    if (!pin) return;

    const zone = deliveryZonesList.find(z => z.pin === pin);
    if (zone) {
      setCheckedZone(zone);
    } else {
      setCheckedZone({
        pin,
        areaEn: 'Uncharted Territory',
        areaTe: 'అపరిచిత మండలం',
        deliverable: false,
        deliveryTimeEn: 'N/A',
        deliveryTimeTe: 'N/A',
        assignedDeliveryBoy: 'N/A',
        deliveryBoyPhone: 'N/A'
      });
    }
    setCheckTriggered(true);
  };

  return (
    <div className="space-y-8 my-6">
      {/* Search Input Zone Checker */}
      <div className="bg-emerald-50/50 p-6 md:p-8 rounded-3xl border border-emerald-100 max-w-3xl mx-auto">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-sm shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-emerald-950 mb-1">
              {t.checkTitle}
            </h3>
            <p className="text-stone-600 text-xs md:text-sm font-sans">
              {t.checkSubtitle}
            </p>
          </div>
        </div>

        <form onSubmit={handleCheckPin} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
            placeholder={t.placeholder}
            className="flex-1 px-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
          />
          <button
            type="submit"
            className="bg-emerald-900 hover:bg-emerald-800 text-stone-100 text-xs md:text-sm font-semibold px-6 py-3 rounded-xl transition duration-200 cursor-pointer shadow-xs active:scale-95"
          >
            {t.checkBtn}
          </button>
        </form>

        {checkTriggered && checkedZone && (
          <div className="mt-6 p-5 rounded-2xl bg-white border border-stone-100 shadow-sm animate-fadeIn">
            {checkedZone.deliverable ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-800 font-bold font-sans">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>{t.deliverableMsg} ({language === 'en' ? checkedZone.areaEn : checkedZone.areaTe})</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-stone-50 rounded-lg text-stone-500">
                      <Timer className="w-4 h-4 text-emerald-700" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 block uppercase font-mono tracking-wider">{t.estTime}</span>
                      <span className="text-stone-800 text-sm font-semibold">
                        {language === 'en' ? checkedZone.deliveryTimeEn : checkedZone.deliveryTimeTe}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-stone-50 rounded-lg text-stone-500">
                      <Truck className="w-4 h-4 text-emerald-700" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 block uppercase font-mono tracking-wider">{t.assignedPartner}</span>
                      <span className="text-stone-800 text-sm font-semibold flex items-center gap-1">
                        {checkedZone.assignedDeliveryBoy}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={`tel:${checkedZone.deliveryBoyPhone}`}
                    className="flex-1 min-w-[140px] border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-stone-400" />
                    {t.callBtn}
                  </a>
                  <a
                    href={`https://wa.me/${checkedZone.deliveryBoyPhone.replace(/\D/g, '')}?text=Hi%20Annapurna%20Courier,%20just%20checking%20my%20order`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-white" />
                    {t.whatsappBtn}
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-rose-800 font-bold font-sans">
                  <XCircle className="w-5 h-5 text-rose-600" />
                  <span>{t.undeliverableMsg}</span>
                </div>
                <p className="text-stone-600 text-xs leading-relaxed font-sans">
                  {t.undeliverableDesc}
                </p>
                <div className="pt-2 flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-1.5 border border-stone-200 rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => alert(language === 'en' ? 'Thank you! We will notify you.' : 'ధన్యవాదాలు! మేము లాంచ్ కావడంతో మీకు తెలియజేస్తాము.')}
                    className="bg-emerald-900 text-white opacity-90 hover:opacity-100 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    {language === 'en' ? 'Alert Me' : 'సమ్మతించు'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Order Tracker (Only visible if an order is active/provided) */}
      {currentOrder && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-xs max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-stone-100">
            <div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-1 rounded-sm uppercase tracking-wider font-mono font-bold">
                {language === 'en' ? 'Active Dispatch' : 'డెలివరీ పురోగతిలో ఉంది'}
              </span>
              <h3 className="text-xl font-serif font-bold text-stone-900 mt-2">
                {t.orderTrack}
              </h3>
              <p className="text-stone-500 text-xs font-sans mt-0.5">
                {t.orderNo}: <span className="font-mono text-emerald-800 font-bold">{currentOrder.id}</span> | {currentOrder.customerName}
              </p>
            </div>

            {onSimulateProgress && (
              <button
                type="button"
                onClick={onSimulateProgress}
                className="bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-semibold py-2 px-4 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
              >
                <Truck className="w-4 h-4 text-amber-700 animate-bounce" />
                {t.simulateBtn}
              </button>
            )}
          </div>

          {/* Stepper tracking */}
          <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
            {currentOrder.trackingSteps.map((step, idx) => {
              const stepTitle = language === 'en' ? step.titleEn : step.titleTe;
              const stepDesc = language === 'en' ? step.descriptionEn : step.descriptionTe;

              return (
                <div key={idx} className="relative flex gap-4 items-start">
                  <div 
                    className={`absolute -left-[21px] w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center transition-colors ${
                      step.done 
                        ? 'bg-emerald-600 border-emerald-600 text-white' 
                        : step.active 
                        ? 'bg-amber-100 border-amber-500 text-amber-800 animate-pulse' 
                        : 'bg-white border-stone-200 text-stone-300'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${step.done ? 'bg-white' : step.active ? 'bg-amber-600' : 'bg-stone-200'}`} />
                  </div>

                  <div className="flex-1 bg-stone-50/50 p-4 rounded-2xl border border-stone-100">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h4 className={`text-sm font-sans font-bold ${step.done ? 'text-emerald-950' : step.active ? 'text-amber-950' : 'text-stone-400'}`}>
                        {stepTitle}
                      </h4>
                      <span className="text-[10px] text-stone-400 font-mono">{step.time}</span>
                    </div>
                    <p className={`text-xs mt-1 leading-relaxed ${step.done ? 'text-stone-600' : step.active ? 'text-stone-600 font-medium' : 'text-stone-400'}`}>
                      {stepDesc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sourced Items summary */}
          <div className="mt-8 bg-stone-50 p-4 rounded-2xl border border-stone-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2 leading-none">
              {t.items}
            </h4>
            <div className="text-xs text-stone-600 space-y-1">
              {currentOrder.items.map((item, id) => (
                <div key={id} className="flex justify-between font-sans">
                  <span>{language === 'en' ? item.product.nameEn : item.product.nameTe} × {item.quantity}</span>
                  <span className="font-semibold text-stone-800">₹{item.product.price * item.quantity}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-amber-900 text-sm">
                <span>Total</span>
                <span>₹{currentOrder.finalAmount}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Safety Guideline Alert */}
      <div className="bg-amber-50/60 rounded-2xl p-5 border border-amber-200 flex gap-3 max-w-3xl mx-auto">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <h5 className="text-amber-950 text-sm font-bold leading-tight">{t.safetyTitle}</h5>
          <p className="text-stone-600 text-xs leading-relaxed mt-1">{t.safetyDesc}</p>
        </div>
      </div>
    </div>
  );
}
