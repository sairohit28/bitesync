import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Lazily initialize Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY is not configured in environment variables');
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

// We will fetch the mockup database directly inside the prompt so that Gemini knows exactly what dishes are available.
const SERVICE_RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'Tandoor Palace',
    cuisines: ['North Indian', 'Biryani'],
    menu: [
      { id: 'item-101', name: 'Classic Butter Chicken', price: 14.99, isVeg: false, description: 'Rich, buttery tomato cream gravy with chicken' },
      { id: 'item-102', name: 'Paneer Makhani', price: 12.99, isVeg: true, description: 'Velvet tomato-butter gravy with cheese' },
      { id: 'item-103', name: 'Garlic Butter Naan', price: 2.99, isVeg: true, description: 'Clay oven baked flatbread with garlic' },
      { id: 'item-104', name: 'Slow Dum Mutton Biryani', price: 16.99, isVeg: false, description: 'Saffron lamb layered basmati rice' },
      { id: 'item-105', name: 'Amritsari Paneer Tikka Stacks', price: 10.99, isVeg: true, description: 'Mustard oil yogurt charcoal paneer' },
      { id: 'item-106', name: 'Gulab Jamun Duo', price: 4.99, isVeg: true, description: 'Warm syrup sweet fried dumplings' }
    ]
  },
  {
    id: 'rest-2',
    name: 'Pizzeria Romana',
    cuisines: ['Italian & Pizza', 'Pastas'],
    menu: [
      { id: 'item-201', name: 'Margherita DOC Pizza', price: 13.99, isVeg: true, description: 'Buffalo mozarella, tomato pulp, sweeter basil' },
      { id: 'item-202', name: 'Double Spicy Diavola', price: 15.99, isVeg: false, description: 'Spianata salami, chorizo crumbles, hot honey' },
      { id: 'item-203', name: 'Creamy Truffle Wild Mushroom Fettuccine', price: 16.50, isVeg: true, description: 'Egg pasta tossed in porcini butter sauce' },
      { id: 'item-204', name: 'Cheesy Garlic Pull-Apart Bread', price: 7.99, isVeg: true, description: 'Crisp sourdough rolls with garlic butter' },
      { id: 'item-205', name: 'Classic Espresso Tiramisu', price: 6.99, isVeg: true, description: 'Ladyfingers soaked in coffee, mascarpone' }
    ]
  },
  {
    id: 'rest-3',
    name: 'The Burger Lab',
    cuisines: ['Burgers & Fast Food'],
    menu: [
      { id: 'item-301', name: 'Ultimate Double Beef Smash Burger', price: 11.99, isVeg: false, description: 'Angus beef, cheddar, caramelized onions, secret sauce' },
      { id: 'item-302', name: 'Veggies & Herbs Truffle Burger', price: 10.99, isVeg: true, description: 'Handmade lentil patch, swiss cheese, truffle mayo' },
      { id: 'item-303', name: 'Crispy Parmesan Truffle Fries', price: 5.49, isVeg: true, description: 'Shoestring potatoes, pecorino parmesan dust, truffle oil' },
      { id: 'item-304', name: 'Hot Buffalo Chicken Glazed Wings', price: 8.99, isVeg: false, description: 'Vibrant hot pepper glaze wings, blue cheese dip' },
      { id: 'item-305', name: 'Thick Oreo Salted Fudge Milkshake', price: 5.99, isVeg: true, description: 'Oreos blended in vanilla ice cream with chocolate swirl' }
    ]
  },
  {
    id: 'rest-4',
    name: 'Wok & Roll',
    cuisines: ['Chinese & Asian', 'Dim Sum'],
    menu: [
      { id: 'item-401', name: 'Crystal Chicken Soup Dumplings (Xiao Long Bao)', price: 9.99, isVeg: false, description: 'Juicy broth soup dumplings filled with fresh chicken' },
      { id: 'item-402', name: 'Sichuan Chili Paneer / Tofu Stirfry', price: 11.99, isVeg: true, description: 'Tofu or paneer in hot chili garlic sauce' },
      { id: 'item-403', name: 'Classic Sichuan Kung Pao Chicken', price: 13.99, isVeg: false, description: 'Zesty vinegar peanut chicken with chili skins' },
      { id: 'item-404', name: 'Signature Veg Hakka Noodles', price: 9.49, isVeg: true, description: 'Noodles tossed with spring onion and cabbage' }
    ]
  },
  {
    id: 'rest-5',
    name: 'Green Garden Cafe',
    cuisines: ['Healthy & Salads', 'Organic'],
    menu: [
      { id: 'item-501', name: 'Artisanal Avocado Charcoal Toast', price: 9.99, isVeg: true, description: 'Smashed avocado, cherry tomato salsa, seeds on charcoal crust' },
      { id: 'item-502', name: 'The Ultimate Greens & Quinoa Bowl', price: 11.50, isVeg: true, description: 'Warm quinoa, organic dinosaur kale, sesame-ginger sauce' },
      { id: 'item-503', name: 'Gluten-free Hummus Platter', price: 10.99, isVeg: true, description: 'Smoky red pepper hummus with high fiber seed crackers' },
      { id: 'item-504', name: 'Detoxifying Premium Cold-Press Green Juice', price: 5.99, isVeg: true, description: 'Cucumber, celery, apple, spinach, fresh ginger lemon juice' }
    ]
  },
  {
    id: 'rest-6',
    name: 'Sushi Zen',
    cuisines: ['Sushi & Japanese', 'Sashimi'],
    menu: [
      { id: 'item-601', name: 'Signature Spicy Bluefin Tuna Crunch Roll', price: 15.99, isVeg: false, description: 'Spicy minced bluefin tuna, cucumber, tempura flakes' },
      { id: 'item-602', name: 'Rainbow Roll Platter deluxe', price: 17.50, isVeg: false, description: 'California roll base wrapped with assorted sashimi & avocado' },
      { id: 'item-603', name: 'Spicy Shoyu Tofu & Mushroom Ramen', price: 14.50, isVeg: false, description: 'Egg, tofu cubes, Shoyu mushroom broth with fresh noodles' },
      { id: 'item-604', name: 'Strawberry Saffron Mochi Ice Cream Double', price: 5.99, isVeg: true, description: 'Strawberry-saffron cream encased in soft chewy rice dough' }
    ]
  },
  {
    id: 'rest-7',
    name: 'Taqueria Del Sol',
    cuisines: ['Mexican & Tacos'],
    menu: [
      { id: 'item-701', name: 'Slow Beef Quesabirria Tacos', price: 11.99, isVeg: false, description: 'Corn tortillas, shredded beef birria, melted jack, dipping broth' },
      { id: 'item-702', name: 'California Quesadilla Supreme', price: 10.50, isVeg: false, description: 'Monterey cheese, spiced chicken, sliced jalapenos' },
      { id: 'item-703', name: 'Hand-mashed Fresh Guacamole & Homemade Chips', price: 6.99, isVeg: true, description: 'Creamy avocado hand crushed, spices, tortilla chips' },
      { id: 'item-704', name: 'Golden Crispy Caramel Churros Duo', price: 5.49, isVeg: true, description: 'Deep fried cinnamon sugar loops with cajeta dipping fudge' }
    ]
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // API Check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Food Assistant Recommendation Proxy
  app.post('/api/gemini/recommend', async (req, res) => {
    try {
      const { prompt, currentRestaurantId, cartItems } = req.body;

      if (!prompt) {
        res.status(400).json({ error: 'Prompt is required' });
        return;
      }

      // Lazy check Gemini credentials
      let ai;
      try {
        ai = getGeminiClient();
      } catch (err: any) {
        console.warn('Gemini client creation error:', err.message);
        res.json({
          text: `⚠️ **AI Service Offline**: To unlock personalized dish recommendations and food planning, please head to the **Settings > Secrets** panel in the AI Studio UI and insert your \`GEMINI_API_KEY\`!
          
In the meantime, feel free to explore our delicious restaurants!`,
          recommendations: []
        });
        return;
      }

      // Build context of restaurants & menus for the model
      const restaurantContextString = JSON.stringify(SERVICE_RESTAURANTS, null, 2);
      const cartContext = cartItems && cartItems.length > 0 
        ? `The user currently has these items in their cart: ${JSON.stringify(cartItems)}` 
        : `The user's cart is currently empty.`;

      const currentRestText = currentRestaurantId 
        ? `The user is currently viewing the menu of restaurant with ID: "${currentRestaurantId}". Prioritize suggesting items from this restaurant if relevant, or suggest alternative cuisines if they desire changes.`
        : `The user is browsing the general restaurant explorer directory.`;

      const systemInstruction = `You are "SpiceFinder AI" - a friendly, helpful, and highly passionate food concierge assistant in a food ordering app (similar to Zomato/UberEats).
Your task is to answer user food cravings, diet restrictions, or ordering advice based STRICTLY on the restaurants and menus listed in this database:
${restaurantContextString}

Current context:
- ${currentRestText}
- ${cartContext}

Instructional Rules:
1. Always suggest dishes that ACTUALLY exist in the menu database above. Never invent dishes that do not exist!
2. Answer in rich, friendly Markdown with beautiful formatting, bullet points, and appetizing tone.
3. For EVERY dish you mention or suggest, you MUST append a special actionable token on its own line or next to the item name, strictly formatted as:
[[ADD_ITEM:restaurantId:itemId:itemName:price]]
Example: "I highly recommend the **Classic Butter Chicken** from Tandoor Palace [[ADD_ITEM:rest-1:item-101:Classic Butter Chicken:14.99]] for a rich evening."
This allows the client app to render interactive 'Add to Cart' buttons next to your text message!
4. Keep explanations concise, delicious, and engaging. Introduce yourself as SpiceFinder AI!`;

      // Single call to ai.models.generateContent containing system instruction & user prompt
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = response.text || "I was unable to come up with recommendations. Please try asking again!";
      
      // Parse out recommendations from the generated text for structured convenience (in case they need objects)
      const recommendations: any[] = [];
      const regex = /\[\[ADD_ITEM:([^:]+):([^:]+):([^:]+):([^\]]+)\]\]/g;
      let match;
      while ((match = regex.exec(responseText)) !== null) {
        const [_, restaurantId, itemId, itemName, priceStr] = match;
        recommendations.push({
          restaurantId,
          itemId,
          itemName,
          price: parseFloat(priceStr)
        });
      }

      res.json({
        text: responseText,
        recommendations
      });

    } catch (error: any) {
      console.error('Gemini proxy error:', error);
      res.status(500).json({ 
        error: 'AI assistant call failed', 
        details: error.message 
      });
    }
  });

  // Vite integration pattern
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
    console.log(`Express server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Server failed to start:', error);
});
