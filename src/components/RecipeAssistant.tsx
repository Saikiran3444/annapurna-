import { useState } from 'react';
import { Language, Product, CartItem } from '../types';
import { productsList } from '../data/appData';
import { Sparkles, Soup, ChefHat, Clock, AlertCircle, ShoppingBag, CheckCircle2, RefreshCw } from 'lucide-react';

interface RecipeAssistantProps {
  language: Language;
  cartItems: CartItem[];
  onAddIngredientToCart: (product: Product) => void;
}

export default function RecipeAssistant({ language, cartItems, onAddIngredientToCart }: RecipeAssistantProps) {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [recipeResult, setRecipeResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'steps' | 'health'>('overview');
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const t = {
    en: {
      assistantHeader: 'Vedic AI Recipe Assistant',
      assistantSub: 'Let our smart organic advisor craft standard mouthwatering zero-chemical recipes in English & Telugu using ingredients in your cart or kitchen.',
      cartImport: 'Import Cart Ingredients',
      suggestBtn: 'Generate Traditional Recipe',
      loadingMsg: 'Consulting Annapurna culinary guidelines...',
      sourcingNotice: 'Annapurna item available! Click to add to cart.',
      ingredientsTab: 'Ingredients Needed',
      stepsTab: 'Cooking Guidelines',
      healthTab: 'Nutritional Sourcing Insight',
      overviewTab: 'Recipe Overview',
      difficulty: 'Complexity',
      servings: 'Yield',
      prep: 'Prep Time',
      cook: 'Cook Time',
      annapurnaItems: 'Specific Sourcing Recommendations:',
      otherItems: 'Other Pantry Elements:',
      stepStatus: 'Click each step to mark as complete',
      noSelections: 'Please select at least 1-2 organic ingredients first, or click to import your active shopping cart items!'
    },
    te: {
      assistantHeader: 'సేంద్రీయ వేద ఏఐ వంటల సహాయకుడు',
      assistantSub: 'మీ కార్ట్ లోని వస్తువులను ఉపయోగించి లక్ష్మీ దేవి శైలిలో అద్భుతమైన సాంప్రదాయ ఆరోగ్య రెసిపీలను వెంటనే తెలుగులో సృష్టించండి.',
      cartImport: 'కార్ట్ గింజల డౌన్లోడ్',
      suggestBtn: 'సాంప్రదాయ వంటకాన్ని సృష్టించు',
      loadingMsg: 'రసాయన రహిత అద్భుత వంటకాన్ని సిద్ధం చేస్తున్నాము...',
      sourcingNotice: 'అన్నపూర్ణ వద్ద అందుబాటులో ఉంది! కార్ట్ చేయి.',
      ingredientsTab: 'కావాల్సిన పదార్థాలు',
      stepsTab: 'తయారీ విధానం',
      healthTab: 'పోషక విలువల విశేషాలు',
      overviewTab: 'వంటకం వివరాలు',
      difficulty: 'క్లిష్టత',
      servings: 'పరిమాణం',
      prep: 'ప్రిపరేషన్ సమయం',
      cook: 'వంట సమయం',
      annapurnaItems: 'ప్రత్యేక అన్నపూర్ణ సేంద్రీయ పదార్థాలు:',
      otherItems: 'ఇతర తాజా అవసరాలు:',
      stepStatus: 'వండిన ప్రతి దశను పూర్తయినట్లు మార్క్ చేయండి',
      noSelections: 'దయచేసి మొదట 1-2 సేంద్రీయ ఇంగ్రిడియంట్స్ ఎంచుకోండి, లేదా మీ కార్ట్‌లోని వస్తువులను ఒకే క్లిక్‌తో ఇంపోర్ట్ చేసుకోండి!'
    }
  }[language];

  // Map of basic search terms to help filter products
  const handleToggleIngredient = (ingredientName: string) => {
    setSelectedIngredients(prev => 
      prev.includes(ingredientName) 
        ? prev.filter(i => i !== ingredientName)
        : [...prev, ingredientName]
    );
  };

  const handleImportCart = () => {
    if (cartItems.length === 0) {
      alert(language === 'en' ? 'Your cart is current empty!' : 'మీ కార్ట్‌ ఖాళీగా ఉంది!');
      return;
    }
    const cartNames = cartItems.map(item => language === 'en' ? item.product.nameEn : item.product.nameTe);
    setSelectedIngredients(prev => {
      const merged = new Set([...prev, ...cartNames]);
      return Array.from(merged);
    });
  };

  const clearSelections = () => {
    setSelectedIngredients([]);
    setRecipeResult(null);
    setCheckedSteps({});
  };

  const handleSuggestRecipe = async () => {
    setLoading(true);
    setErrorMsg(null);
    setRecipeResult(null);
    setCheckedSteps({});

    try {
      const response = await fetch('/api/recipes/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients: selectedIngredients,
          language
        })
      });

      if (!response.ok) {
        throw new Error('Server returned an error status while processing recipe request');
      }

      const data = await response.json();
      if (data.recipe) {
        setRecipeResult(data.recipe);
        setActiveTab('overview');
      } else {
        throw new Error('Invalid response structure received from API');
      }
    } catch (e: any) {
      console.error(e);
      setErrorMsg(language === 'en' 
        ? 'Could not fetch suggestion right now. Please test again or ensure your env file has credentials.'
        : 'వంటకం సూచనను పొందలేకపోయాము. దయచేసి మళ్ళీ ప్రయత్నించండి.'
      );
    } finally {
      setLoading(false);
    }
  };

  const tryFindProduct = (ingredientText: string): Product | null => {
    const textLower = ingredientText.toLowerCase();
    // Try to find if any core product name matches
    return productsList.find(p => 
      textLower.includes(p.nameEn.toLowerCase().split(' ')[0]) || 
      textLower.includes(p.nameTe.split(' ')[0]) ||
      p.nameEn.toLowerCase().split(' ').some(word => word.length > 3 && textLower.includes(word))
    ) || null;
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="my-6 max-w-4xl mx-auto" id="recipe-assistant-module">
      <div className="bg-amber-50/70 border border-amber-100 rounded-3xl p-6 md:p-8 shadow-xs">
        {/* Title and Intro */}
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-amber-600 text-white rounded-2xl shadow-sm shrink-0">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-amber-950 mb-1 flex items-center gap-1.5 flex-wrap">
              {t.assistantHeader}
              <span className="bg-amber-100 text-amber-800 text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded-md border border-amber-200">
                AI Sourced
              </span>
            </h3>
            <p className="text-stone-600 text-xs md:text-sm">
              {t.assistantSub}
            </p>
          </div>
        </div>

        {/* Preset Ingredients checklist */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 leading-none">
              {language === 'en' ? 'Select Sourcing Base or Grains' : 'ధాన్యాలు లేదా పదార్థాలు ఎంచుకోండి'}
            </span>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleImportCart}
                className="text-xs text-emerald-800 bg-emerald-100/60 font-semibold px-2.5 py-1 rounded-lg border border-emerald-200 hover:bg-emerald-100 cursor-pointer flex items-center gap-1 shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {t.cartImport}
              </button>
              {selectedIngredients.length > 0 && (
                <button
                  type="button"
                  onClick={clearSelections}
                  className="text-xs text-stone-600 hover:text-stone-900 px-2.5 py-1 rounded-lg hover:bg-stone-100 cursor-pointer shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 max-h-40 overflow-y-auto p-1 border border-stone-100 rounded-xl bg-white/50">
            {productsList.map((product) => {
              const prodName = language === 'en' ? product.nameEn : product.nameTe;
              const isSelected = selectedIngredients.includes(prodName);
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleToggleIngredient(prodName)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition cursor-pointer select-none ${
                    isSelected 
                      ? 'bg-amber-600 border-amber-600 text-white shadow-xs' 
                      : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {prodName}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA Suggest Button */}
        <div className="flex justify-center">
          <button
            type="button"
            disabled={loading}
            onClick={handleSuggestRecipe}
            className={`w-full sm:w-auto bg-amber-950 text-stone-100 font-bold px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-md hover:bg-amber-900 transition active:scale-95 disabled:opacity-50 cursor-pointer`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                <span>{t.loadingMsg}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span>{t.suggestBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Error message block */}
        {errorMsg && (
          <div className="mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Sincere warning if empty selection clicked */}
        {!recipeResult && !loading && selectedIngredients.length === 0 && (
          <div className="mt-6 text-center py-6 border border-dashed border-stone-200 rounded-2xl bg-white/40">
            <Soup className="w-8 h-8 text-amber-800/40 mx-auto mb-2" />
            <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
              {t.noSelections}
            </p>
          </div>
        )}

        {/* Displaying AI suggestions */}
        {recipeResult && (
          <div className="mt-8 bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs animate-fadeIn text-stone-800">
            {/* Header of suggestions */}
            <div className="bg-linear-to-r from-amber-900 to-amber-950 text-white p-6 md:p-8">
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider mb-2 inline-block">
                {language === 'en' ? 'Annapurna Certified Organic recipe' : 'అన్నపూర్ణ ఆర్గానిక్ వంటకం'}
              </span>
              <h4 className="text-2xl font-serif font-bold tracking-tight">
                {recipeResult.recipeName}
              </h4>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed font-sans italic">
                {recipeResult.nutritionalBenefits}
              </p>
            </div>

            {/* Quick stats panel */}
            <div className="grid grid-cols-4 border-b border-stone-100 bg-stone-50 text-center text-xs py-3.5">
              <div className="border-r border-stone-100">
                <span className="text-stone-400 block text-[9px] uppercase font-mono tracking-wider">{t.difficulty}</span>
                <span className="font-semibold text-stone-800">{recipeResult.difficulty || 'Easy'}</span>
              </div>
              <div className="border-r border-stone-100">
                <span className="text-stone-400 block text-[9px] uppercase font-mono tracking-wider">{t.prep}</span>
                <span className="font-semibold text-stone-800">{recipeResult.prepTime}</span>
              </div>
              <div className="border-r border-stone-100">
                <span className="text-stone-400 block text-[9px] uppercase font-mono tracking-wider">{t.cook}</span>
                <span className="font-semibold text-stone-800">{recipeResult.cookTime}</span>
              </div>
              <div>
                <span className="text-stone-400 block text-[9px] uppercase font-mono tracking-wider">{t.servings}</span>
                <span className="font-semibold text-stone-800">{recipeResult.servings}</span>
              </div>
            </div>

            {/* Tabs control */}
            <div className="flex border-b border-stone-100 text-xs md:text-sm">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-3 px-2 font-bold text-center border-b-2 transition cursor-pointer ${
                  activeTab === 'overview'
                    ? 'border-amber-800 text-amber-950 bg-stone-50/40'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {t.overviewTab}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ingredients')}
                className={`flex-1 py-3 px-2 font-bold text-center border-b-2 transition cursor-pointer ${
                  activeTab === 'ingredients'
                    ? 'border-amber-800 text-amber-950 bg-stone-50/40'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {t.ingredientsTab}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('steps')}
                className={`flex-1 py-3 px-2 font-bold text-center border-b-2 transition cursor-pointer ${
                  activeTab === 'steps'
                    ? 'border-amber-800 text-amber-950 bg-stone-50/40'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {t.stepsTab}
              </button>
            </div>

            {/* Content box based on active tabs */}
            <div className="p-6 md:p-8 font-sans">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <h5 className="text-emerald-950 text-xs font-bold uppercase tracking-wider mb-2 leading-none flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-800" />
                      {language === 'en' ? 'Quick Nutritional Review' : 'ఆరోగ్య సంక్షిప్త సమాచారం'}
                    </h5>
                    <p className="text-stone-700 text-xs leading-relaxed leading-relaxed font-sans">
                      {recipeResult.nutritionalBenefits}
                    </p>
                  </div>
                  
                  <div className="text-xs text-stone-500 leading-relaxed pt-2">
                    {language === 'en' ? 'Annapurna organic ingredients help lower your daily exposure to endocrine-disrupting chemicals and boost native trace micronutrients.' 
                      : 'అన్నపూర్ణ బ్రాండ్ సేంద్రీయ దినుసులు శరీరంలో విషపదార్థాల సంచితాన్ని నిరోధించి రోగనిరోధక శక్తిని పెంచుతాయి.'}
                  </div>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-6">
                  {/* Part 1: Sourced Annapurna ingredients */}
                  <div>
                    <h5 className="text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 leading-none">
                      {t.annapurnaItems}
                    </h5>
                    <div className="space-y-2">
                      {recipeResult.annapurnaIngredients?.map((ing: string, idx: number) => {
                        const matchedProduct = tryFindProduct(ing);
                        return (
                          <div key={idx} className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-orange-50/40 border border-orange-100">
                            <span className="font-semibold text-stone-800">{ing}</span>
                            {matchedProduct ? (
                              <button
                                type="button"
                                onClick={() => onAddIngredientToCart(matchedProduct)}
                                className="bg-emerald-900 hover:bg-emerald-800 text-stone-100 text-[10px] font-bold px-2 py-1 rounded-sm shrink-0 transition flex items-center gap-1 shadow-xs cursor-pointer active:scale-95"
                              >
                                <ShoppingBag className="w-3 h-3 text-emerald-200" />
                                ₹{matchedProduct.price} • {language === 'en' ? 'Add' : 'కార్ట్ చేయి'}
                              </button>
                            ) : (
                              <span className="text-[10px] text-stone-400 font-medium italic">{t.sourcingNotice}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Part 2: other household items */}
                  {recipeResult.otherIngredients && recipeResult.otherIngredients.length > 0 && (
                    <div>
                      <h5 className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-3 leading-none">
                        {t.otherItems}
                      </h5>
                      <ul className="list-disc pl-5 text-xs text-stone-600 space-y-1.5">
                        {recipeResult.otherIngredients?.map((ing: string, idx: number) => (
                          <li key={idx}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'steps' && (
                <div className="space-y-4">
                  <div className="text-[11px] text-amber-800/80 italic font-medium mb-3">
                    {t.stepStatus}
                  </div>
                  {recipeResult.instructions?.map((step: string, idx: number) => {
                    const isChecked = !!checkedSteps[idx];
                    return (
                      <div 
                        key={idx} 
                        onClick={() => toggleStep(idx)}
                        className={`p-3.5 rounded-xl border transition duration-200 flex gap-3 cursor-pointer select-none items-start ${
                          isChecked 
                            ? 'bg-stone-50 border-stone-200 text-stone-400 opacity-70 line-through' 
                            : 'bg-white border-stone-100 text-stone-700 hover:border-amber-200'
                        }`}
                      >
                        <div className="shrink-0 mt-0.5">
                          {isChecked ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-stone-300 text-[10px] flex items-center justify-center font-bold text-amber-900 bg-amber-50">
                              {idx + 1}
                            </div>
                          )}
                        </div>
                        <span className="text-xs leading-relaxed">{step}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
