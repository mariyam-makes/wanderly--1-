import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent telemetry
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not defined. AI Planner will run with premium preset responses.');
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// REST API for AI Trip Generation
app.post('/api/generate-trip', async (req, res) => {
  const { destination, days, travelers, budget, notes } = req.body;

  if (!destination || !days) {
    return res.status(400).json({ error: 'Destination and number of days are required.' });
  }

  const client = getAiClient();

  if (!client) {
    // Elegant preset generator if API key is missing
    return res.json(generatePresetItinerary(destination, Number(days), Number(travelers) || 2, budget || 'Luxury', notes));
  }

  try {
    const prompt = `Create a highly-polished, high-fidelity luxury day-by-day travel itinerary for a ${days}-day trip to ${destination}.
    The travelers group consists of ${travelers} traveler(s). The requested budget classification is: ${budget}.
    Additional wishes list: "${notes || 'luxury experience with curated gastronomy and breathtaking landmarks'}"

    You must strictly provide detailed, highly realistic activity cards, local restaurant reservations, high-end landmarks, and a meticulous, itemized budget cost breakdown for flights, hotels, food, transportation, and activities.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are Wanderly's ultra-luxury digital travel concierge. You map out elite, realistic, premium day-by-day vacation itineraries. Your output must strictly fit the application's JSON structure. Ensure you generate exactly the specified number of days, starting from Day 1 up to Day ${days}. Provide realistic pricing values in USD, custom named activities, timings (e.g. "09:00 AM", "12:30 PM", "03:00 PM", "07:30 PM"), descriptions, exact landmark names, local popular high-end restaurants, and cost breakdowns. Do not include markdown formatting or wrapping outside of raw JSON.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dayByDay: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER, description: 'The day number (1, 2, ...)' },
                  title: { type: Type.STRING, description: 'Themes or key areas of exploration for this specific day' },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING, description: 'Timing of the activity, e.g. "09:00 AM" or "08:00 PM"' },
                        title: { type: Type.STRING, description: 'Title of the curated event or booking' },
                        description: { type: Type.STRING, description: 'Elaborate, premium description indicating what makes this highly unique' },
                        cost: { type: Type.NUMBER, description: 'Direct or estimated entry/booking cost in USD' },
                        location: { type: Type.STRING, description: 'Specific venue, coordinates description, neighborhood, or landmark name' }
                      },
                      required: ['time', 'title', 'description', 'cost', 'location']
                    }
                  }
                },
                required: ['day', 'title', 'activities']
              }
            },
            recommendations: {
              type: Type.OBJECT,
              properties: {
                attractions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                hotels: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                restaurants: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ['attractions', 'hotels', 'restaurants']
            },
            budgetEstimate: {
              type: Type.OBJECT,
              properties: {
                flights: { type: Type.NUMBER },
                hotels: { type: Type.NUMBER },
                food: { type: Type.NUMBER },
                transportation: { type: Type.NUMBER },
                activities: { type: Type.NUMBER },
                totalCost: { type: Type.NUMBER }
              },
              required: ['flights', 'hotels', 'food', 'transportation', 'activities', 'totalCost']
            }
          },
          required: ['dayByDay', 'recommendations', 'budgetEstimate']
        }
      }
    });

    const jsonText = response.text || '{}';
    const parsedData = JSON.parse(jsonText);
    return res.json(parsedData);
  } catch (error: any) {
    console.error('Error generating AI plan:', error);
    res.status(500).json({
      error: 'Failed to generate travel plan via AI.',
      details: error.message,
      fallback: generatePresetItinerary(destination, Number(days), Number(travelers) || 2, budget || 'Luxury', notes)
    });
  }
});

// Fallback high-fidelity local itinerary planner if API keys are missing or fail
function generatePresetItinerary(dest: string, days: number, travelers: number, budget: string, notes: string) {
  const dByDay = [];
  const baseMulti = budget === 'Luxury' ? 2.5 : budget === 'Premium' ? 1.5 : 0.9;
  
  for (let i = 1; i <= days; i++) {
    dByDay.push({
      day: i,
      title: i === 1 ? `Welcome to ${dest} & First Impressions` : i === days ? 'Farewell & Scenic Souvenirs' : `Exploring Historical Quarters & Fine Artistry`,
      activities: [
        {
          time: '09:00 AM',
          title: 'Premium Private Orientation Tour',
          description: `Begin your journey in ${dest} with an exclusive chauffeured tour of local historical marvels, customized exactly to your tempo.`,
          cost: Math.round(150 * baseMulti),
          location: 'City Center'
        },
        {
          time: '01:00 PM',
          title: 'Curated Lunch at Michelin Star Partner',
          description: 'Savor seasonal local delicacies prepared by visionary chefs in a private booth reserved exclusively for Wanderly members.',
          cost: Math.round(120 * baseMulti),
          location: 'Gourmet Quarter'
        },
        {
          time: '04:00 PM',
          title: 'Artisanal Design Workshop or Exclusive Spa',
          description: 'Enjoy custom pampering treatments with native herbs and essential oils, designed to wash away travel stresses entirely.',
          cost: Math.round(200 * baseMulti),
          location: 'Grand Wellness Pavilion'
        },
        {
          time: '08:00 PM',
          title: 'Private Yacht Cruise or Rooftop Feast',
          description: `Glide past beautiful twinkling modern lights and historical bridges while enjoying live musical acts and a customized menu.`,
          cost: Math.round(250 * baseMulti),
          location: 'Scenic Waterfront'
        }
      ]
    });
  }

  const fl = Math.round(800 * baseMulti * travelers);
  const ht = Math.round(500 * baseMulti * days);
  const fd = Math.round(150 * baseMulti * days * travelers);
  const tr = Math.round(80 * baseMulti * days);
  const ac = Math.round(220 * baseMulti * days);

  return {
    dayByDay: dByDay,
    recommendations: {
      attractions: [`Scenic Historical Heritage Site`, `Contemporary Design & Architecture Tower`, `Private Botanical Canopy & Spa`],
      hotels: [`Aman Resorts & Spa ${dest}`, `The Ritz-Carlton ${dest}`, `Grand Bellevue Grand Suite`],
      restaurants: [`L'Atelier de Gastronomie`, `Tasting Counter & Lounge`, `Secret Local Garden Restaurant`]
    },
    budgetEstimate: {
      flights: fl,
      hotels: ht,
      food: fd,
      transportation: tr,
      activities: ac,
      totalCost: fl + ht + fd + tr + ac
    }
  };
}

// Hook Vite dev server middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development middleware mounted successfully.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wanderly Web App running smoothly on port ${PORT}`);
  });
}

startServer();
