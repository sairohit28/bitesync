import { Restaurant, MenuItem } from './types';

export const CUISINES = [
  { name: 'All', icon: 'Utensils' },
  { name: 'North Indian', icon: 'Flame' },
  { name: 'Italian & Pizza', icon: 'Pizza' },
  { name: 'Burgers & Fast Food', icon: 'ChefHat' },
  { name: 'Chinese & Asian', icon: 'Soup' },
  { name: 'Healthy & Salads', icon: 'Leaf' },
  { name: 'Mexican & Tacos', icon: 'Sparkles' },
  { name: 'Sushi & Japanese', icon: 'Fish' },
  { name: 'Desserts & Bakes', icon: 'CakeSlice' }
];

const RAW_MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'Tandoor Palace',
    rating: 4.6,
    reviewsCount: 1240,
    cuisines: ['North Indian', 'Biryani', 'Mughlai'],
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&q=80&w=600',
    distance: 1.8,
    timeToDeliver: 25,
    costForTwo: 30,
    address: '102 Taj Chowk, Block B, Premium Market, New Delhi',
    tags: ['Best Seller', 'Spicy', 'North Indian'],
    isOffers: true,
    promoText: '50% OFF up to $10 | Use Code TANDOOR50',
    reviews: [
      { id: 'rev-1', author: 'Rahul Sharma', rating: 5, comment: 'The butter chicken is out of this world! Super creamy and perfect level of spice. Naans were thin and crispy.', date: 'May 28, 2026' },
      { id: 'rev-2', author: 'Ananya Goel', rating: 4, comment: 'Very tasty paneer tikka, but took a bit longer to deliver on sunday night. Overall excellent quality.', date: 'May 24, 2026' }
    ],
    menu: [
      {
        id: 'item-101',
        name: 'Classic Butter Chicken',
        price: 14.99,
        description: 'Tender tandoori chicken cooked in a rich, buttery, spiced tomato gravy finished with fresh heavy cream.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.8,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Portion Size',
            choices: [
              { name: 'Half portion', price: 0 },
              { name: 'Full portion (Serves 2)', price: 6.99 }
            ]
          }
        ]
      },
      {
        id: 'item-102',
        name: 'Paneer Makhani',
        price: 12.99,
        description: 'Cottage cheese cubes simmered in our signature velvet tomato-butter sauce loaded with fenugreek leaves.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.7,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-103',
        name: 'Garlic Butter Naan',
        price: 2.99,
        description: 'Leavened flatbread garnished with minced garlic and coriander leaves, baked inside traditional clay tandoor oven.',
        isVeg: true,
        rating: 4.9,
        category: 'Breads & Rice',
        image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-104',
        name: 'Slow Dum Mutton Biryani',
        price: 16.99,
        description: 'Aromatic basmati rice layered with premium tender lamb slow-cooked with saffron, cardamom, and mint.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.9,
        category: 'Breads & Rice',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Raita Preference',
            choices: [
              { name: 'Cucumber Onion Raita', price: 0 },
              { name: 'Boondi Raita', price: 0 },
              { name: 'Double Raita Extra Large', price: 1.49 }
            ]
          }
        ]
      },
      {
        id: 'item-105',
        name: 'Amritsari Paneer Tikka Stacks',
        price: 10.99,
        description: 'Large blocks of paneer marinated with hot mustard oil, yellow yogurt and crushed spices, charbroiled to crispy edges.',
        isVeg: true,
        rating: 4.5,
        category: 'Appetizers',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-106',
        name: 'Gulab Jamun Duo',
        price: 4.99,
        description: 'Two golden fried whey dumplings soaked in rosewater and green cardamom flavored warm syrup.',
        isVeg: true,
        rating: 4.8,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-2',
    name: 'Pizzeria Romana',
    rating: 4.7,
    reviewsCount: 890,
    cuisines: ['Italian & Pizza', 'Pastas', 'Salads'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    distance: 2.3,
    timeToDeliver: 30,
    costForTwo: 35,
    address: '42 Corso Via Roma, Heights Highroad, New York',
    tags: ['Woodfired', 'Artisanal', 'Italian'],
    isOffers: true,
    promoText: '20% OFF | Code SAVEPZZA',
    reviews: [
      { id: 'rev-3', author: 'Markus D.', rating: 5, comment: 'The Margherita actually tastes like Naples! Light crust and fantastic San Marzano tomatoes.', date: 'May 30, 2026' },
      { id: 'rev-4', author: 'Julie K.', rating: 4, comment: 'Loved the Truffle Macaroni, but it was incredibly rich. High quality ingredients throughout.', date: 'May 25, 2026' }
    ],
    menu: [
      {
        id: 'item-201',
        name: 'Margherita DOC Pizza',
        price: 13.99,
        description: 'Buffalo mozzarella, heirloom San Marzano tomato pulp, cold-press olive oil, fresh sweet basil on 48h poolish crust.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.9,
        category: 'Woodfired Pizzas',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Base Selection',
            choices: [
              { name: 'Neapolitan Thick Soft Crust', price: 0 },
              { name: 'Roman Thin & Crispy', price: 0 },
              { name: 'Gluten-Free Flour Base', price: 2.99 }
            ]
          }
        ]
      },
      {
        id: 'item-202',
        name: 'Double Spicy Diavola',
        price: 15.99,
        description: 'Spianata Calabrese salami, spicy chorizo crumbles, pickled Jalapeno, mozzarella, and dynamic hot honey drizzle.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.8,
        category: 'Woodfired Pizzas',
        image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-203',
        name: 'Creamy Truffle Wild Mushroom Fettuccine',
        price: 16.50,
        description: 'Fresh egg fettuccine tossed with porcini and wild oyster mushrooms, finished in white truffle butter emulsion.',
        isVeg: true,
        rating: 4.7,
        category: 'Handmade Pasta',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Protein Additions',
            choices: [
              { name: 'None', price: 0 },
              { name: 'Sub Grilled Herb Chicken breast', price: 3.50 },
              { name: 'Add jumbo butterflied shrimp', price: 5.99 }
            ]
          }
        ]
      },
      {
        id: 'item-204',
        name: 'Cheesy Garlic Pull-Apart Bread',
        price: 7.99,
        description: 'Wood fired dense sourdough roll stuffed with minced wild herbs, sea-salt flakes, mozzarella, and garlic compound butter.',
        isVeg: true,
        rating: 4.6,
        category: 'Sides & Starters',
        image: 'https://images.unsplash.com/photo-1573145959142-b9a3854b73fd?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-205',
        name: 'Classic Espresso Tiramisu',
        price: 6.99,
        description: 'Layers of premium imported Italian ladyfingers bathed in house-cold brew espresso syrup, nested in silky mascarpone mousse.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.9,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-3',
    name: 'The Burger Lab',
    rating: 4.5,
    reviewsCount: 1540,
    cuisines: ['Burgers & Fast Food', 'Wings', 'Milkshakes'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    distance: 0.9,
    timeToDeliver: 20,
    costForTwo: 22,
    address: '88 Tech Boulevard, Ground Level, Silicon Valley',
    tags: ['Ultra Fast', 'Indulgent', 'American'],
    isOffers: false,
    promoText: 'Buy 1 Get 1 on Double Cheeseburger! Tuesdays',
    reviews: [
      { id: 'rev-5', author: 'Danielle H.', rating: 5, comment: 'Best smashed patties in the city. The brioche bun was toasted to perfection. Truffle fires are addicting.', date: 'May 31, 2026' },
      { id: 'rev-6', author: 'Ethan W.', rating: 4, comment: 'Burgers are superb but the line is always huge. Delivery is definitely the smart move.', date: 'May 19, 2026' }
    ],
    menu: [
      {
        id: 'item-301',
        name: 'Ultimate Double Beef Smash Burger',
        price: 11.99,
        description: 'Two dry-aged premium Angus beef laced patties, double American melted cheddar, homemade caramelized onion jam, secret Lab-sauce on artisan bun.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.9,
        category: 'Smash Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Extra toppings',
            choices: [
              { name: 'Standard config', price: 0 },
              { name: 'Crispy Hickory Smoked Bacon', price: 1.99 },
              { name: 'Fried Cage-Free Egg', price: 1.49 }
            ]
          }
        ]
      },
      {
        id: 'item-302',
        name: 'Veggies & Herbs Truffle Burger',
        price: 10.99,
        description: 'A savory handmade lentil-quinoa based roasted vegetable burger cooked flat, loaded with Swiss cheese, arugula leaves and dynamic truffle confit mayo.',
        isVeg: true,
        rating: 4.4,
        category: 'Smash Burgers',
        image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-303',
        name: 'Crispy Parmesan Truffle Fries',
        price: 5.49,
        description: 'Shoestring potatoes dusted uniformly in natural white truffle dust, dry ages pecorino parmesan crystals and sea salt.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.7,
        category: 'Crunchy Lab Sides',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-304',
        name: 'Hot Buffalo Chicken Glazed Wings',
        price: 8.99,
        description: 'Eight pieces of double-dredged extra crispy chicken flappers coated uniformly with hot Louisiana pepper gloss, served alongside blue cheese dressing.',
        isVeg: false,
        rating: 4.6,
        category: 'Crunchy Lab Sides',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-305',
        name: 'Thick Oreo Salted Fudge Milkshake',
        price: 5.99,
        description: 'Thick blended premium Madagascar vanilla seed ice cream packed with premium dark chocolate Oreos chunks, fudge ripples and vanilla whip.',
        isVeg: true,
        rating: 4.8,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-4',
    name: 'Wok & Roll',
    rating: 4.3,
    reviewsCount: 710,
    cuisines: ['Chinese & Asian', 'Dim Sum', 'Noodles'],
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600',
    distance: 3.1,
    timeToDeliver: 32,
    costForTwo: 28,
    address: '7 Chinaberry Alley, Dragon Road Corner, San Francisco',
    tags: ['Fresh Wok', 'Authentic', 'Sichuan'],
    isOffers: true,
    promoText: 'Free Steamed Dumplings on orders above $30',
    reviews: [
      { id: 'rev-7', author: 'Cavin L.', rating: 4, comment: 'Nice wokhei on the Hakka noodles. The soup dumplings were perfectly filled. Will order again.', date: 'May 30, 2026' },
      { id: 'rev-8', author: 'Linyun Z.', rating: 5, comment: 'Absolutely authentic Kung Pao! Perfect balancing of vinegar, sugar, and authentic dry Sichuan chilis.', date: 'May 20, 2026' }
    ],
    menu: [
      {
        id: 'item-401',
        name: 'Crystal Chicken Soup Dumplings (Xiao Long Bao)',
        price: 9.99,
        description: 'Six steamed dumplings containing juicy pasture-raised minced chicken filling and aromatic hot broth, prepared fresh dynamically.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.8,
        category: 'Dim Sums',
        image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-402',
        name: 'Sichuan Chili Paneer / Tofu Stirfry',
        price: 11.99,
        description: 'Crispy soy cubes or fresh paneer cubes tossed aggressively with green bell pepper, onion wedges and hot dark soy-garlic sauce.',
        isVeg: true,
        rating: 4.5,
        category: 'Wok Mains',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-403',
        name: 'Classic Sichuan Kung Pao Chicken',
        price: 13.99,
        description: 'Marinated bird-eye diced chicken flash-fried with dark vinegar, sweet garlic glaze, host peanuts and dried long red chili skins.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.7,
        category: 'Wok Mains',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-404',
        name: 'Signature Veg Hakka Noodles',
        price: 9.49,
        description: 'Thin standard street-style wheat noodles wok-tossed with carrot juliennes, spring onion, dynamic white pepper, cabbage, and soy.',
        isVeg: true,
        rating: 4.6,
        category: 'Handmade Noodles',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-5',
    name: 'Green Garden Cafe',
    rating: 4.8,
    reviewsCount: 620,
    cuisines: ['Healthy & Salads', 'Organic', 'Juices'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    distance: 1.2,
    timeToDeliver: 15,
    costForTwo: 24,
    address: '15 Health Lane, Wellness Enclave, Austin',
    tags: ['Superfoods', 'Organic', 'Gluten-Free'],
    isOffers: true,
    promoText: 'Get a free Immunity Booster Ginger Shot with any Salad bowl',
    reviews: [
      { id: 'rev-9', author: 'Mark T.', rating: 5, comment: 'The Quinoa bowl with lemon kale dressing is outstanding. Clean fuel for the body, and incredibly fresh.', date: 'May 28, 2026' },
      { id: 'rev-10', author: 'Selena P.', rating: 5, comment: 'Avocado toast is beautiful looking and taste is wonderful. They use rustic charcoal bread!', date: 'May 26, 2026' }
    ],
    menu: [
      {
        id: 'item-501',
        name: 'Artisanal Avocado Charcoal Toast',
        price: 9.99,
        description: 'Smashed organic Hass avocado, cherry tomato salsa, crumbled feta cheese, pumpkin seeds, micro-herbs on toasted house-baked active charcoal sourdough.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.8,
        category: 'All Day Toast',
        image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Egg Addition',
            choices: [
              { name: 'Keep it vegan', price: 0 },
              { name: 'Add one organic poached egg', price: 1.49 },
              { name: 'Double poached eggs', price: 2.49 }
            ]
          }
        ]
      },
      {
        id: 'item-502',
        name: 'The Ultimate Greens & Quinoa Bowl',
        price: 11.50,
        description: 'Fluffy warm quinoa, organic dinosaur kale, soft roasted sweet potato cubes, edamame beans, raw cucumber curls, with our signature creamy sesame-ginger vinegarette.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.9,
        category: 'Super Bowls',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-503',
        name: 'Gluten-free Hummus & Grilled Mediterranean Vegetables Platter',
        price: 10.99,
        description: 'Smoky roasted red pepper hummus, stuffed grape leaves, grilled eggplant, zucchini ribbons, paired with high fiber seeded crackers.',
        isVeg: true,
        rating: 4.6,
        category: 'Super Bowls',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-504',
        name: 'Detoxifying Premium Cold-Press Green Juice',
        price: 5.99,
        description: 'Hydrating blend of cucumber, celery, fresh Granny Smith apple, wild spinach, pure lemon extract, and fresh zesty organic ginger roots.',
        isVeg: true,
        rating: 4.7,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-6',
    name: 'Sushi Zen',
    rating: 4.9,
    reviewsCount: 950,
    cuisines: ['Sushi & Japanese', 'Sashimi', 'Ramen'],
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600',
    distance: 2.1,
    timeToDeliver: 28,
    costForTwo: 50,
    address: '82 Kyoto Passage, Central District, Seattle',
    tags: ['Premium', 'Artisan Chef', 'Japanese'],
    isOffers: false,
    reviews: [
      { id: 'rev-11', author: 'Takeshi M.', rating: 5, comment: 'Incredible knife skills. The Salmon Nigiri is incredibly buttery and the sushi rice has perfect structure and vinegar ratio.', date: 'May 31, 2026' },
      { id: 'rev-12', author: 'Emma R.', rating: 4, comment: 'One of the best premium places in town. Spicy Tuna roll is stellar but the Tonkotsu Ramen is incredibly comforting too.', date: 'May 23, 2026' }
    ],
    menu: [
      {
        id: 'item-601',
        name: 'Signature Spicy Bluefin Tuna Crunch Roll',
        price: 15.99,
        description: 'Eight pieces. Spicy minced bluefin tuna, cucumber cores, loaded with crushed gold tempura flakes, unagi sweet glaze and dynamic chili aioli.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.9,
        category: 'Maki Rolls',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Wasabi & soy level',
            choices: [
              { name: 'Standard portions', price: 0 },
              { name: 'Extra Wasabi paste and artisanal pickled ginger', price: 0.99 }
            ]
          }
        ]
      },
      {
        id: 'item-602',
        name: 'Rainbow Roll Platter deluxe',
        price: 17.50,
        description: 'California roll base wrapped delicately with fresh slices of Salmon, Yellowtail, Bluefin Tuna and sliced avocado.',
        isVeg: false,
        rating: 4.8,
        category: 'Maki Rolls',
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-603',
        name: 'Spicy Shoyu Tofu & Mushroom Ramen',
        price: 14.50,
        description: 'Comforting 12-hour vegetable and dark soy broth, fresh wheat noodles, soy marinated soft egg, butter enoki, charred organic tofu cubes, dashi oils.',
        isVeg: false, // egg makes it non-vegan
        isBestSeller: true,
        rating: 4.7,
        category: 'Hot Bowls',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-604',
        name: 'Strawberry Saffron Mochi Ice Cream Double',
        price: 5.99,
        description: 'Two spheres of soft, pillowy sweet Japanese rice dough wraps enclosing creamy handmade strawberry-saffron cream.',
        isVeg: true,
        rating: 4.8,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=400'
      }
    ]
  },
  {
    id: 'rest-7',
    name: 'Taqueria Del Sol',
    rating: 4.4,
    reviewsCount: 520,
    cuisines: ['Mexican & Tacos', 'Burritos', 'Quesadillas'],
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600',
    distance: 1.5,
    timeToDeliver: 22,
    costForTwo: 20,
    address: '67 Sunset Boulevard, Plaza Market, Los Angeles',
    tags: ['Zesty', 'Street-Style', 'Mexican'],
    isOffers: true,
    promoText: 'Buy 2 get 1 FREE on soft Birria Tacos',
    reviews: [
      { id: 'rev-13', author: 'Carlos E.', rating: 5, comment: 'The quesabirria tacos are insane! Crispy tortilla, super juicy tender beef and authentic dipping consomme broth.', date: 'May 31, 2026' },
      { id: 'rev-14', author: 'Taylor S.', rating: 4, comment: 'Chips and salsa were perfect. Guacamole was freshly pounded and loaded with lime chunk!', date: 'May 23, 2026' }
    ],
    menu: [
      {
        id: 'item-701',
        name: 'Slow Beef Quesabirria Tacos',
        price: 11.99,
        description: 'Three local corn tortillas filled with slow-cooked shredded beef birria, melted Monterey Jack cheese, raw onions, chopped cilantro, served alongside warm rich dipping broth.',
        isVeg: false,
        isBestSeller: true,
        rating: 4.9,
        category: 'Artisanal Tacos',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400',
        addons: [
          {
            title: 'Salsa Heat Level',
            choices: [
              { name: 'Salsa Verde (Mild Tangy)', price: 0 },
              { name: 'Salsa Roja (Medium Spicy)', price: 0 },
              { name: 'Habanero Fire Salsa (Extremely Hot)', price: 0 }
            ]
          }
        ]
      },
      {
        id: 'item-702',
        name: 'California Quesadilla Supreme',
        price: 10.50,
        description: 'Large grilled wheat flour tortilla stuffed with spiced chicken chunks or roasted fajita vegetables, melted mixed cheeses, sliced jalapeños, and sour cream.',
        isVeg: false,
        rating: 4.6,
        category: 'Sides & Plates',
        image: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-703',
        name: 'Hand-mashed Fresh Guacamole & Homemade Chips',
        price: 6.99,
        description: 'Peeled Haas avocadoes, sea salt flakes, chopped red onion, jalapeño bits, picked cilantro leaves, fresh squeezed Key limes. Served with hot yellow tortilla chips.',
        isVeg: true,
        isBestSeller: true,
        rating: 4.8,
        category: 'Sides & Plates',
        image: 'https://images.unsplash.com/photo-1574051216692-f046b9a89c92?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'item-704',
        name: 'Golden Crispy Caramel Churros Duo',
        price: 5.49,
        description: 'Two loops of fried crisp choux pastry dusted extensively with premium cinnamon sugar crystals, paired with warm Cajeta caramel fudge sauce dipping side.',
        isVeg: true,
        rating: 4.7,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400'
      }
    ]
  }
];

const RAW_MOCK_COUPONS = [
  { code: 'TANDOOR50', discountType: 'percentage', value: 50, maxDiscount: 10, minPurchase: 15, desc: '50% off up to $10 on Tandoor Palace orders' },
  { code: 'SAVEPZZA', discountType: 'percentage', value: 20, maxDiscount: 8, minPurchase: 20, desc: '20% off up to $8 on Pizzeria Romana orders' },
  { code: 'ZOMATO50', discountType: 'percentage', value: 50, maxDiscount: 10, minPurchase: 15, desc: '50% off up to $10 for first orders!' },
  { code: 'FREEDEL', discountType: 'fixed', value: 3.99, maxDiscount: 3.99, minPurchase: 10, desc: 'Free Delivery! Save $3.99 on the delivery fee' },
  { code: 'SUPERFEAST', discountType: 'percentage', value: 30, maxDiscount: 15, minPurchase: 30, desc: '30% off up to $15 on orders above $30' }
];

// Indian Address Mappings for Restaurants
const INDIAN_ADDRESSES: { [key: string]: string } = {
  'rest-1': '102 Taj Chowk, Block B, Premium Market, New Delhi',
  'rest-2': '42 Marine Drive, Nariman Point, Mumbai',
  'rest-3': '88 Tech Park, Outer Ring Road, Bengaluru',
  'rest-4': '7 Park Street, near Victoria Memorial, Kolkata',
  'rest-5': '15 Anna Salai, Wellness Enclave, Chennai',
  'rest-6': '82 Gachibowli High Road, Hitech City, Hyderabad',
  'rest-7': '67 Koregaon Park, Plaza Market, Pune'
};

// Conversions for MOCK_RESTAURANTS to Indian Rupees (₹)
export const MOCK_RESTAURANTS: Restaurant[] = RAW_MOCK_RESTAURANTS.map(rest => {
  const address = INDIAN_ADDRESSES[rest.id] || rest.address;
  const costForTwo = rest.costForTwo * 25; // E.g., 30 USD * 25 = 750 INR
  const promoText = rest.promoText
    ? rest.promoText.replace(/\$(\d+)/g, (_, val) => {
        const inr = parseInt(val) * 25;
        return `₹${inr}`;
      })
    : undefined;

  const menu = rest.menu.map(item => {
    // Convert base price
    const price = Math.round(item.price * 30);
    
    // Convert addons item price
    const addons = item.addons
      ? item.addons.map(add => ({
          ...add,
          choices: add.choices.map(choice => ({
            ...choice,
            price: Math.round(choice.price * 30)
          }))
        }))
      : undefined;

    return {
      ...item,
      price,
      addons
    };
  });

  return {
    ...rest,
    address,
    costForTwo,
    promoText,
    menu
  };
});

// Conversions for MOCK_COUPONS to Indian Rupees (₹)
export const MOCK_COUPONS = RAW_MOCK_COUPONS.map(coup => {
  const minPurchase = Math.round(coup.minPurchase * 25);
  const maxDiscount = Math.round(coup.maxDiscount * 25);
  const value = coup.discountType === 'percentage' ? coup.value : Math.round(coup.value * 25);
  
  // Format description
  const desc = coup.desc
    .replace(/\$(\d+)/g, (_, val) => {
      const inr = parseInt(val) * 25;
      return `₹${inr}`;
    })
    .replace(/Save \$3\.99/g, "Save ₹99")
    .replace(/\$3\.99/g, "₹99");

  return {
    ...coup,
    value,
    maxDiscount,
    minPurchase,
    desc
  };
});
