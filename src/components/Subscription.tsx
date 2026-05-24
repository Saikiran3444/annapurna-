import { Language, Product } from '../types';
import { subscriptionPacksList } from '../data/appData';
import { Sparkles, Check, ShoppingBag, Leaf, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface SubscriptionProps {
  language: Language;
  onSubscribe: (pack: { id: string; nameEn: string; nameTe: string; price: number; image: string }, frequency: string) => void;
}

export default function Subscription({ language, onSubscribe }: SubscriptionProps) {
  const [selectedFreq, setSelectedFreq] = useState<Record<string, 'weekly' | 'monthly'>>({
    sub1: 'monthly',
    sub2: 'monthly',
    sub3: 'monthly'
  });

  const t = {
    en: {
      title: 'Family Monthly Grocery Subscriptions',
      subtitle: 'Never run out of pure, chemical-free food ingredients. Lock in wholesale farm pricing, customize items, and get scheduled door delivery.',
      subscribeBtn: 'Subscribe Now & Start Saving',
      freqLabel: 'Preferred Sourcing Cycle',
      weeklyOption: 'Weekly Drop (4 times/month)',
      monthlyOption: 'Monthly Flat Drop (Save More)',
      savingsBadge: 'Member Special Price',
      deliveryTerms: 'Pause, edit items, or cancel anytime under 1-click subscription dashboard.',
      includes: 'Pack Inclusions (Bilingual Certified):',
      helpText: 'How are subscriptions packed?',
      helpDesc: 'All subscription grains are sealed in airtight glass jars or biodegradable cotton bags, keeping shelf-lives high naturally.'
    },
    te: {
      title: 'కుటుంబ నెలవారీ పోషక సబ్స్క్రిప్షన్ ప్యాక్‌లు',
      subtitle: 'కల్తీ లేని నిత్యావసరాలకు ఇక ఆందోళన వద్దు. నేరుగా రైతుల ధరల ప్రయోజనం పొందండి మరియు ప్రతి వారం డోర్ క్లీన్ డెలివరీ పొందండి.',
      subscribeBtn: 'ఇప్పుడే సబ్‌స్క్రైబ్ చేసుకోండి',
      freqLabel: 'డెలివరీ సమయ చక్రం',
      weeklyOption: 'వారానికి ఒకసారి (నెలకి 4 సార్లు)',
      monthlyOption: 'నెలవారీ ఒకేసారి (మరింత ప్రాధాన్యత ఆదా)',
      savingsBadge: 'సభ్యుల ప్రత్యేక వీక్లీ ధర',
      deliveryTerms: 'మీరు ఎప్పుడైనా మీ సబ్స్క్రిప్షన్ను 1-క్లిక్ ద్వారా ఆపవచ్చు లేదా మార్చవచ్చు.',
      includes: 'ప్యాక్ లో ఉండే వస్తువులు:',
      helpText: 'ప్యాకింగ్ ఎలా చేయబడుతుంది?',
      helpDesc: 'ప్రకృతి సాంద్రత గల ఆహారాలు గాలి చొరబడని గాజు జార్లలో మరియు నేత కాటన్ సంచులలో క్లీన్‌గా ప్యాక్ చేయబడతాయి.'
    }
  }[language];

  const handleFreqChange = (packId: string, freq: 'weekly' | 'monthly') => {
    setSelectedFreq(prev => ({ ...prev, [packId]: freq }));
  };

  return (
    <section className="py-12 bg-stone-50 rounded-3xl px-6 md:px-12 my-6 border border-stone-200" id="subscription-packs-section">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          {language === 'en' ? 'Annapurna Recurring Sourcing Plan' : 'అన్నపూర్ణ రికరింగ్ ప్లాన్స్'}
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-stone-900 font-bold tracking-tight mb-4">
          {t.title}
        </h2>
        <p className="text-stone-600 text-base md:text-lg max-w-3xl mx-auto font-sans leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {subscriptionPacksList.map((pack) => {
          const savingsText = language === 'en' ? pack.savingsEn : pack.savingsTe;
          const itemsList = language === 'en' ? pack.itemsEn : pack.itemsTe;
          const packName = language === 'en' ? pack.nameEn : pack.nameTe;
          const currentFreq = selectedFreq[pack.id];
          
          // Adjusted price if weekly drops are chosen
          const basePrice = pack.price;
          const finalPrice = currentFreq === 'weekly' ? Math.round(basePrice * 1.05) : basePrice;

          return (
            <div 
              key={pack.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:border-emerald-500 transition-all duration-300 flex flex-col relative"
            >
              <div className="h-48 relative overflow-hidden bg-stone-100 shrink-0">
                <img 
                  src={pack.image} 
                  alt={packName} 
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider mb-1 inline-block">
                    {savingsText}
                  </span>
                  <h3 className="text-white text-lg font-serif font-bold tracking-tight leading-tight">
                    {packName}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="text-3xl font-bold text-emerald-950">₹{finalPrice}</span>
                    <span className="text-stone-500 text-xs font-sans">/ {language === 'en' ? 'Month' : 'నెలకి'}</span>
                  </div>

                  {/* Frequency Cycle Selector */}
                  <div className="mb-6 bg-stone-100 p-1.5 rounded-xl border border-stone-200">
                    <span className="text-[11px] uppercase font-mono tracking-wider text-stone-500 block px-2 mb-1.5">
                      {t.freqLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() => handleFreqChange(pack.id, 'monthly')}
                        className={`text-[11px] py-1.5 px-2 rounded-lg font-medium transition cursor-pointer ${
                          currentFreq === 'monthly'
                            ? 'bg-amber-100 text-amber-950 shadow-xs ring-1 ring-amber-200'
                            : 'text-stone-600 hover:bg-stone-50'
                        }`}
                      >
                        {language === 'en' ? '1x Flat Drop' : 'ఒకేసారి డ్రాప్'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFreqChange(pack.id, 'weekly')}
                        className={`text-[11px] py-1.5 px-2 rounded-lg font-medium transition cursor-pointer ${
                          currentFreq === 'weekly'
                            ? 'bg-emerald-100 text-emerald-950 shadow-xs ring-1 ring-emerald-200'
                            : 'text-stone-600 hover:bg-stone-50'
                        }`}
                      >
                        {language === 'en' ? '4x Weekly Drop' : 'వారానికొకసారి'}
                      </button>
                    </div>
                  </div>

                  {/* Pack items */}
                  <div className="mb-6">
                    <h4 className="text-stone-800 text-xs font-bold uppercase tracking-wider mb-3 leading-none">
                      {t.includes}
                    </h4>
                    <div className="space-y-2">
                      {itemsList.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-stone-600 text-xs">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-stone-100 pt-6">
                  <button
                    type="button"
                    onClick={() => onSubscribe(pack, currentFreq)}
                    className="w-full bg-emerald-900 hover:bg-emerald-800 text-stone-100 text-xs md:text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition duration-200 cursor-pointer shadow-xs active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4 text-emerald-300" />
                    {t.subscribeBtn}
                  </button>
                  <p className="text-center text-[10px] text-stone-400 mt-2 font-sans italic">
                    {t.deliveryTerms}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 flex flex-col md:flex-row items-start gap-4">
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-serif font-bold text-amber-950 text-base mb-1">
            {t.helpText}
          </h4>
          <p className="text-stone-600 text-sm leading-relaxed">
            {t.helpDesc}
          </p>
        </div>
      </div>
    </section>
  );
}
