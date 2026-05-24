import { Farmer, Language } from '../types';
import { farmersList } from '../data/appData';
import { UserCheck, ShieldCheck, MapPin, Sprout } from 'lucide-react';

interface AboutFarmersProps {
  language: Language;
}

export default function AboutFarmers({ language }: AboutFarmersProps) {
  const t = {
    en: {
      title: 'Our Farmers, Our Heroes',
      subtitle: 'Know the hands that grow your food. Complete farm-to-plate traceability and organic confidence.',
      certified: '100% Certified Natural',
      certifiedDesc: 'Practising organic and Vedic farming with zero chemicals, shielding your family’s health.',
      acreage: 'Eco Sourced',
      activeCrop: 'Core Sourcing',
      knowStore: 'Meet Our Local Sourcing Partners',
      whyTitle: 'Bridging Local Farms Directly To Your Table',
      whyDesc: 'Annapurna Organic Foods works directly with marginal farmers in Andhra Pradesh & Telangana. By paying fair wages directly and bypassing abusive middlemen, we ensure that you get the freshest crops while keeping our farming communities thriving.',
      trustBadge: 'NPOP Organic Standard Certified',
      labTestedBadge: '100% Traceable & Lab Tested'
    },
    te: {
      title: 'మన వ్యవసాయదారులు - మన నాయకులు',
      subtitle: 'మీ ఆహారాన్ని పండించే చేతులను స్వయంగా తెలుసుకోండి. పూర్తి పారదర్శకత మరియు కల్తీ లేని నాణ్యత.',
      certified: '100% ప్రకృతి వ్యవసాయం',
      certifiedDesc: 'ఎటువంటి రసాయన ఎరువులు లేకుండా పురాతన వేద వ్యవసాయ మరియు జీవామృతం పద్ధతులలో పండించబడినవి.',
      acreage: 'సహజ వనరులు',
      activeCrop: 'ప్రధాన పంట',
      knowStore: 'మా స్థానిక రైతు భాగస్వాములను కలవండి',
      whyTitle: 'నేరుగా రైతుల భూమి నుండి మీ వంటశాల వరకు',
      whyDesc: 'అన్నపూర్ణ ఆర్గానిక్ ఫుడ్స్ ఆంధ్రప్రదేశ్ మరియు తెలంగాణ రైతులతో నేరుగా భాగస్వామ్య ఒప్పందాలు కలిగి ఉంది. దళారీల దోపిడీ లేకుండా రైతులకు గిట్టుబాటు ధరను అందిస్తూ, మీకు అత్యంత తాజా మరియు ఆరోగ్యకర పంటలను అందిస్తున్నాము.',
      trustBadge: 'NPOP సేంద్రీయ ప్రమాణాల ధృవీకరణ',
      labTestedBadge: '100% ప్రయోగశాల పరీక్షలు పొందిన ఉత్పత్తులు'
    }
  }[language];

  return (
    <section className="py-12 bg-amber-50/40 rounded-3xl px-6 md:px-12 my-6 border border-amber-100" id="about-farmers-section">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 mb-4">
          <Sprout className="w-3.5 h-3.5" />
          {t.trustBadge}
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-amber-950 font-bold tracking-tight mb-4">
          {t.title}
        </h2>
        <p className="text-stone-600 text-base md:text-lg font-sans max-w-2xl mx-auto">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {farmersList.map((farmer) => (
          <div key={farmer.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 flex flex-col hover:shadow-md transition duration-300">
            <div className="h-56 relative overflow-hidden bg-stone-100">
              <img 
                src={farmer.image} 
                alt={language === 'en' ? farmer.nameEn : farmer.nameTe} 
                className="w-full h-full object-cover select-none transition duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-100" />
                {100}% Organic
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-1">
                  {language === 'en' ? farmer.nameEn : farmer.nameTe}
                </h3>
                <div className="flex items-center gap-1.5 text-stone-500 text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>
                    {language === 'en' ? farmer.villageEn : farmer.villageTe}, {language === 'en' ? farmer.districtEn : farmer.districtTe}
                  </span>
                </div>
                
                <p className="text-stone-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{language === 'en' ? farmer.storyEn : farmer.storyTe}&rdquo;
                </p>
              </div>

              <div className="border-t border-stone-100 pt-4 mt-auto">
                <div className="flex justify-between text-xs">
                  <div>
                    <span className="text-stone-400 block uppercase font-mono tracking-wider mb-0.5">{t.activeCrop}</span>
                    <span className="text-emerald-800 font-semibold font-sans">
                      {language === 'en' ? farmer.cropEn : farmer.cropTe}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-stone-400 block uppercase font-mono tracking-wider mb-0.5">{t.certified}</span>
                    <span className="text-emerald-700 font-semibold flex items-center gap-1 justify-end">
                      <UserCheck className="w-3 h-3" /> NPOP Cert
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-900 text-stone-100 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="flex-1">
          <h3 className="text-2xl font-serif font-bold text-amber-100 mb-4">
            {t.whyTitle}
          </h3>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            {t.whyDesc}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 shrink-0 w-full md:w-auto">
          <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-800 text-center">
            <span className="text-xs text-emerald-400 font-mono block mb-1">Traceability</span>
            <span className="text-sm font-semibold block text-white">{t.labTestedBadge}</span>
          </div>
          <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-800 text-center">
            <span className="text-xs text-emerald-400 font-mono block mb-1">Direct Share</span>
            <span className="text-sm font-semibold block text-white">75% Paid to Growers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
