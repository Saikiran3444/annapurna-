import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Lazy initialization of Gemini API Client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY is not defined. Please add it in the Secrets panel in the Settings menu.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// REST endpoint for AI recipe suggestions using Annapurna Organic Foods
app.post('/api/recipes/suggest', async (req, res) => {
  try {
    const { ingredients = [], language = 'en' } = req.body;
    
    // Check if the api key exists, if not, use a polished fallback to keep the app working gracefully
    const hasKey = !!process.env.GEMINI_API_KEY;
    if (!hasKey) {
      console.warn('GEMINI_API_KEY is not present! Returning highly structured fallback organic recipes.');
      // Fallback response inside the API route when API Key is missing.
      const fallbackRecipes: Record<string, any> = {
        en: {
          recipeName: 'Traditional Organic Ragi Moong Khichdi',
          prepTime: '15 Mins',
          cookTime: '25 Mins',
          difficulty: 'Easy',
          servings: '2-3',
          annapurnaIngredients: [
            'Heritage Organic Sprouted Ragi Flour',
            'Organic Yellow Moong Dal',
            'Wood-Pressed Black Sesame Oil',
            'High-Curcumin Pure Salem Turmeric Powder'
          ],
          otherIngredients: [
            'Fresh chopped carrots & beans',
            'Sliver of fresh ginger & green chillies',
            'Asafoetida (Hing) a pinch',
            'Water (3 cups)'
          ],
          instructions: [
            'Wash and soak Organic Yellow Moong Dal for 15 minutes.',
            'In a vessel, mix 1/2 cup Sprouted Ragi Flour with 1 cup water until smooth without lumps.',
            'Heat Wood-Pressed Sesame Oil in a cooker, add cumin seeds, chopped ginger, green chillies, and fresh vegetables.',
            'Stir in a pinch of High-Curcumin Turmeric powder and unpolished Moong Dal, sautéing for 2 minutes.',
            'Add the ragi flour slurry along with 2 more cups of water and salt to taste.',
            'Cook on medium flame for 3 whistles or simmer on open vessel for 20 minutes until creamy and fully cooked.',
            'Serve piping hot with a drizzle of pure cow ghee.'
          ],
          nutritionalBenefits: 'This superfood meal is extremely rich in natural calcium (from Ragi) and easy-to-digest vegetable proteins (from unpolished Moong Dal). Perfect for strengthening bones, enhancing energy levels, and maintaining metabolic rate without spiked blood sugars.'
        },
        te: {
          recipeName: 'మొలకెత్తిన సాంప్రదాయ కొర్ర బియ్యం కిచిడి',
          prepTime: '20 నిమిషాలు',
          cookTime: '25 నిమిషాలు',
          difficulty: 'సులువు',
          servings: '3 గురు',
          annapurnaIngredients: [
            'మొలకెత్తిన ఆర్గానిక్ కొర్రలు',
            'నాణ్యమైన పాలిష్ చేయని కందిపప్పు',
            'చెక్క గానుగ పల్లీ నూనె',
            'అధిక కుర్కుమిన్ పసుపు పొడి'
          ],
          otherIngredients: [
            'తాజా నాటు టమోటాలు (సన్నని ముక్కలు)',
            'తాజా పాలకూర ఆకులు (కట్ చేసినవి)',
            'పచ్చిమిర్చి, జీలకర్ర',
            'నీరు (4 కప్పులు)'
          ],
          instructions: [
            'మొలకెత్తిన కొర్రలను మరియు కందిపప్పును శుభ్రంగా కడిగి 20 నిమిషాలు నానబెట్టండి.',
            'ఒక కుక్కర్ లో గానుగ పల్లీ నూనె వేడి చేసి, జీలకర్ర, పచ్చిమిర్చి ముక్కలను దోరగా వేయించండి.',
            'అందులో తోట తాజా టమోటాలు, పాలకూర వేసి 2 నిమిషాలు మగ్గనివ్వండి.',
            'చిటికెడు పసుపు, ఉప్పు వేసి కలిపిన తరువాత నానబెట్టిన కొర్రలు, పప్పు వేసి తిప్పండి.',
            'అనంతరం 4 కప్పుల నీళ్లు పోసి కుక్కర్ మూత పెట్టి 3-4 విజిల్స్ వచ్చే వరకు ఉడికించవలెను.',
            'తాజా కొత్తిమీర తో వేడి వేడిగా వడ్డించండి. ఇది అత్యంత కమ్మని ఆరోగ్యకరమైన పోషక విలువలు గల ఆహారం.'
          ],
          nutritionalBenefits: 'కొర్ర చిరుధాన్యాలలో పీచుపదార్థం అధికంగా ఉంటుంది, ఇది రక్తంలో చక్కెర స్థాయిలను అదుపులో ఉంచుతుంది. పాలిష్ చేయని పప్పు అధిక ప్రోటీన్‌ను ఇస్తుంది. జీర్ణక్రియను నయం చేయడానికి మరియు అధిక బరువును తగ్గించడానికి ఇది అత్యంత రక్షణ కల్పిస్తుంది.'
        }
      };
      
      const sampleFallback = fallbackRecipes[language] || fallbackRecipes['en'];
      
      // Inject some variability if ingredients were sent
      if (ingredients.length > 0) {
        sampleFallback.recipeName = language === 'te' 
          ? `తాజా ${ingredients[0]} మరియు సేంద్రీయ పదార్థాల కలగలుపు వంటకం` 
          : `Custom Organic ${ingredients[0]} Healthy Harvest Pot`;
      }
      
      return res.json({ recipe: sampleFallback, isMock: true });
    }

    // Process using Gemini 3.5-flash
    const ai = getAiClient();
    
    const ingredientsPrompt = ingredients && ingredients.length > 0 
      ? `focused primarily around using some or all of these ingredients: ${ingredients.join(', ')}`
      : 'utilizing healthy native organic ingredients';

    const systemInstruction = language === 'te'
      ? `మీరు అన్నపూర్ణ ఆర్గానిక్ ఫుడ్స్ (Annapurna Organic Foods) బ్రాండ్ కోసం సాంప్రదాయ మరియు ఆరోగ్యకరమైన వంటకాల చెఫ్.
వ్యవసాయ తాజా కూరగాయలు, తృణధాన్యాలు మరియు గానుగ నూనెలను ఉపయోగించే ఒక సంప్రదాయ పోషక వంటకాన్ని సూచించండి.
మీ సమాధానం మొత్తం తెలుగు బాషలో (Telugu language) మాత్రమే ఉండాలి.
సాంప్రదాయ వంట పేర్లు, సులువైన సమయం, పద్ధతులు మరియు ఆరోగ్యం చేకూర్చే విశ్లేషణను వివరంగా ఇవ్వండి.`
      : `You are a culinary expert and traditional nutritionist for Annapurna Organic Foods. 
Produce a traditional, healthy organic recipe utilizing fresh native farm ingredients, cold-pressed oils, and heritage grains. 
Describe how their organic chemical-free nature elevates health. 
All descriptions, ingredients list, and instruction steps should be in plain English.`;

    const userPrompt = `Create an organic culinary recipe ${ingredientsPrompt}. 
Structure the response following the exact JSON Schema provided. 
Provide traditional names, clear prep/cook times, and list which specific Annapurna brand ingredients (e.g., Sona Masuri Rice, Ragi, Yellow Moong Dal, Salem Turmeric, Wood-pressed oil) are ideal. Keep instructions clear and simple for home cooking. Provide a powerful section on nutritional and immune-boosting benefits.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipeName: {
              type: Type.STRING,
              description: 'The name of the appetizing organic recipe.'
            },
            prepTime: {
              type: Type.STRING,
              description: 'Preparation time, e.g. "15 mins" or "15 నిమిషాలు"'
            },
            cookTime: {
              type: Type.STRING,
              description: 'Cooking time, e.g. "20 mins" or "20 నిమిషాలు"'
            },
            difficulty: {
              type: Type.STRING,
              description: 'Difficulty rating, e.g. "Easy", "Medium", "సులువు" or "మధ్యస్థం"'
            },
            servings: {
              type: Type.STRING,
              description: 'Number of servings, e.g. "2-3 servings"'
            },
            annapurnaIngredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of specific high-quality Annapurna items needed for this recipe.'
            },
            otherIngredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of secondary ingredients, vegetables, or water elements required.'
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Chronological cooking steps in simple sentences.'
            },
            nutritionalBenefits: {
              type: Type.STRING,
              description: 'A brief, highly encouraging analysis of the chemical-free health and nutritional benefits of this dish.'
            }
          },
          required: [
            'recipeName',
            'prepTime',
            'cookTime',
            'difficulty',
            'servings',
            'annapurnaIngredients',
            'otherIngredients',
            'instructions',
            'nutritionalBenefits'
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error('Empety response text generated by Gemini.');
    }

    const parsedRecipe = JSON.parse(text);
    return res.json({ recipe: parsedRecipe, isMock: false });

  } catch (error: any) {
    console.error('Error generating recipe suggestion:', error);
    res.status(500).json({ 
      error: 'Failed to generate recipe recommendation', 
      message: error.message || 'Unknown internal error' 
    });
  }
});

// Configure Vite middleware and catch-all for single page fallback
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

setupServer();
