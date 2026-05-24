import { Language } from '../types';
import { ShieldCheck, Award, HelpCircle, Truck, RefreshCw, FileText } from 'lucide-react';

interface PoliciesProps {
  language: Language;
}

export default function Policies({ language }: PoliciesProps) {
  const t = {
    en: {
      certTitle: 'Food Safety & Registration credentials',
      certSubtitle: 'Annapurna Organic Foods maintains absolute regulatory compliance for maximum kitchen safety.',
      fssaiLabel: 'FSSAI Central Food License',
      fssaiNo: 'License No: 13626122000492 (Certified Organic Packer)',
      gstLabel: 'GSTIN Registration',
      gstNo: 'GSTIN: 36AAFCA9212D1Z0 (State Registered Enterprise)',
      shippingTitle: 'Farm Sourcing & Shipping Guidelines',
      shippingDesc: 'We harvest daily at 4:00 AM. Fruits and leafy greens are shipped within 3 hours. Standard dry groceries are unpolished and packed locally. We provide free shipping on orders above ₹499. Below that, a minimal ₹35 local courier fee applies to maintain direct fair compensation for our drivers.',
      refundTitle: '100% No-Questions Refund Policy',
      refundDesc: 'Freshness is our vow. If any vegetable or fruit reaches your home wilted, damaged, or unsatisfactory, simply click to initiate refund or request an instant free replacement in your next delivery Boy run. No return parcel packaging needed.',
      privacyTitle: 'Secure Checkouts & Privacy Pact',
      privacyDesc: 'We protect your local personal data aggressively. We do not use annoying trackers, and your residential address is only ever visible to the assigned delivery driver during his shift. Payments are handled through PCI-compliant gateway proxies.'
    },
    te: {
      certTitle: 'ఆహార భద్రత మరియు లైసెన్స్ వివరాలు',
      certSubtitle: 'అన్నపూర్ణ ఆర్గానిక్ ఫుడ్స్ అన్ని ప్రభుత్వ నిబంధనలకు అనుగుణంగా కఠిన నాణ్యతా ప్రమాణాలను పాటిస్తుంది.',
      fssaiLabel: 'FSSAI కేంద్ర ఆహార లైసెన్స్',
      fssaiNo: 'లైసెన్స్ నంబర్: 13626122000492 (ధృవీకరించబడిన ప్యాకర్)',
      gstLabel: 'జీఎస్టీ నమోదు వివరాలు',
      gstNo: 'GSTIN: 36AAFCA9212D1Z0 (రిజిస్టర్డ్ ఎంటర్‌ప్రైజ్)',
      shippingTitle: 'షిప్పింగ్ మరియు సరఫరా నిబంధనలు',
      shippingDesc: 'ప్రతిరోజూ తెల్లవారుజామున 4 గంటలకే పొలం నుండి కూరగాయలు సేకరించబడతాయి. ₹499 అంతకంటే ఎక్కువ విలువైన ఆర్డర్‌లపై ఉచిత డెలివరీ ఉంటుంది. తక్కువ విలువ గల ఆర్డర్లకు రైతుల సురక్ష రవాణా ఛార్జ్ ₹35 డ్రైవర్లకు నేరుగా చెల్లించబడుతుంది.',
      refundTitle: '100% మనీ-బ్యాక్ వాపసు గ్యారెంటీ',
      refundDesc: 'తాజాదనమే మా బాధ్యత. డెలివరీ సమయంలో ఏవైనా పండ్లు లేదా ఆకుకూరలు వాడిపోయినట్లు అనిపిస్తే, ఎటువంటి ప్రశ్నలు లేకుండా తక్షణమే రీప్లేస్‌మెంట్ లేదా పూర్తి రీఫండ్ అందించబడుతుంది.',
      privacyTitle: 'సురక్షిత లావాదేవీలు & డేటా రక్షణ',
      privacyDesc: 'మీ చిరునామా మరియు ఫోన్ నంబర్ల భద్రతకు మేము కట్టుబడి ఉన్నాము. ఎటువంటి మూడవ పక్ష ప్రకటనల సంస్థలతో మీ సమాచారాన్ని పంచుకోము. గేట్‌వే ప్రోటోకాల్స్ అత్యంత సురక్షితం.'
    }
  }[language];

  return (
    <div className="my-6 max-w-4xl mx-auto space-y-8" id="policies-trust-module">
      {/* Visual Badges of Integrity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex items-start gap-4 shadow-xs">
          <div className="p-3 bg-emerald-600 text-white rounded-xl">
            <Award className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <h4 className="text-emerald-950 font-serif font-bold text-base mb-1">
              {t.certTitle}
            </h4>
            <p className="text-stone-500 text-xs mb-3 font-sans leading-relaxed">
              {t.certSubtitle}
            </p>
            <div className="space-y-1.5 font-sans">
              <div className="text-xs">
                <span className="font-bold text-stone-700 block">{t.fssaiLabel}</span>
                <span className="text-stone-600 font-mono text-[11px] font-bold bg-white px-2 py-0.5 rounded-md border border-stone-100 inline-block mt-0.5">{t.fssaiNo}</span>
              </div>
              <div className="text-xs pt-1">
                <span className="font-bold text-stone-700 block">{t.gstLabel}</span>
                <span className="text-stone-600 font-mono text-[11px] font-bold bg-white px-2 py-0.5 rounded-md border border-stone-100 inline-block mt-0.5">{t.gstNo}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex items-start gap-4 shadow-xs">
          <div className="p-3 bg-amber-600 text-white rounded-xl">
            <ShieldCheck className="w-5 h-5 text-amber-100" />
          </div>
          <div>
            <h4 className="text-amber-950 font-serif font-bold text-base mb-1">
              {t.refundTitle}
            </h4>
            <p className="text-stone-600 text-xs font-sans leading-relaxed">
              {t.refundDesc}
            </p>
            <div className="mt-3 inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold py-1 px-2.5 rounded-full uppercase tracking-wider font-mono">
              <RefreshCw className="w-3 h-3 text-amber-700 shrink-0" /> Refund Guarantee
            </div>
          </div>
        </div>
      </div>

      {/* Accordion / Content Lists */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-start gap-3.5 pb-5 border-b border-stone-100">
          <Truck className="w-5 h-5 text-emerald-800 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-stone-900 font-serif font-bold text-base mb-1">
              {t.shippingTitle}
            </h4>
            <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-sans">
              {t.shippingDesc}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 pb-5 border-b border-stone-100">
          <FileText className="w-5 h-5 text-emerald-800 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-stone-900 font-serif font-bold text-base mb-1">
              {t.privacyTitle}
            </h4>
            <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-sans">
              {t.privacyDesc}
            </p>
          </div>
        </div>

        {/* Small Trust Badge Footnotes */}
        <div className="pt-2 text-center text-stone-400 text-[10px] uppercase tracking-wider font-mono">
          © {new Date().getFullYear()} Annapurna Organic Foods Private Limited • FSSAI Central Pack House
        </div>
      </div>
    </div>
  );
}
