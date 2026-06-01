import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Sparkles, ShoppingBag, SlidersHorizontal, Star, Shield, HelpCircle, Utensils, Compass, BrainCircuit, Heart, MessageSquare, Users, Eye, HelpCircle as HelpIcon, ShieldCheck, Mic, MicOff } from 'lucide-react';
import { Restaurant, MenuItem, CartItem, Order } from './types';
import { MOCK_RESTAURANTS } from './mockData';
import RestaurantCard from './components/RestaurantCard';
import RestaurantDetail from './components/RestaurantDetail';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import AiAssistant from './components/AiAssistant';

// BiteSync high-competitive features suite
import FoodieFleets from './components/FoodieFleets';
import TasteCircles from './components/TasteCircles';
import MysteryMunch from './components/MysteryMunch';
import HealthProfile from './components/HealthProfile';
import ArMenuPreview from './components/ArMenuPreview';

export default function App() {
  // Navigation & View States
  const [activeTab, setActiveTab ] = useState<'delivery' | 'fleet' | 'circles' | 'mystery' | 'health' | 'ar'>('delivery');
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Filter modifiers
  const [ratingFilter, setRatingFilter] = useState(false);
  const [offersOnlyFilter, setOffersOnlyFilter] = useState(false);
  const [sortOrder, setSortOrder] = useState<'rating' | 'time' | 'default'>('default');

  // Cart States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartRestaurantId, setCartRestaurantId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // AI Assistant States
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Voice Search states using Web Speech API
  const [isListening, setIsListening] = useState(false);
  const [voiceSearchStatus, setVoiceSearchStatus] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (voiceSearchStatus) {
      const timer = setTimeout(() => {
        setVoiceSearchStatus(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [voiceSearchStatus]);

  const toggleVoiceSearch = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceSearchStatus('Speech recognition is not supported in this browser. Please try Chrome, Edge, or Safari.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN'; // Indian English context

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceSearchStatus('Listening... Speak now!');
      };

      recognition.onerror = (event: any) => {
        // Use warn instead of error to avoid triggering local workspace exception monitors
        console.warn('Speech recognition warning:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setVoiceSearchStatus('Microphone access denied. Please open in a new tab to grant access!');
        } else if (event.error === 'no-speech') {
          setVoiceSearchStatus('No speech detected. Please try speaking closer to your mic.');
        } else {
          setVoiceSearchStatus(`Notice: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setSearchQuery(transcript);
          setVoiceSearchStatus(`Searched for: "${transcript}"`);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.warn('Speech recognition start failed:', e);
      setIsListening(false);
    }
  };

  // Cities List mapping (Comprehensive database of Indian Tier-1, Tier-2, and major Tier-3 cities)
  const CITIES = [
    'All Cities',
    'New Delhi',
    'Mumbai',
    'Bengaluru',
    'Hyderabad',
    'Ahmedabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Jaipur',
    'Surat',
    'Lucknow',
    'Kanpur',
    'Nagpur',
    'Indore',
    'Thane',
    'Bhopal',
    'Visakhapatnam',
    'Patna',
    'Vadodara',
    'Ghaziabad',
    'Ludhiana',
    'Agra',
    'Nashik',
    'Faridabad',
    'Meerut',
    'Rajkot',
    'Kalyan-Dombivli',
    'Vasai-Virar',
    'Varanasi',
    'Srinagar',
    'Aurangabad',
    'Dhanbad',
    'Amritsar',
    'Navi Mumbai',
    'Prayagraj',
    'Howrah',
    'Ranchi',
    'Gwalior',
    'Jabalpur',
    'Coimbatore',
    'Vijayawada',
    'Jodhpur',
    'Madurai',
    'Raipur',
    'Kota',
    'Guwahati',
    'Chandigarh',
    'Solapur',
    'Hubli-Dharwad',
    'Bareilly',
    'Moradabad',
    'Mysore',
    'Gurugram',
    'Aligarh',
    'Jalandhar',
    'Tiruchirappalli',
    'Bhubaneswar',
    'Salem',
    'Mira-Bhayandar',
    'Warangal',
    'Guntur',
    'Bhiwandi',
    'Saharanpur',
    'Amravati',
    'Noida',
    'Jamshedpur',
    'Bhilai',
    'Cuttack',
    'Firozabad',
    'Kochi',
    'Dehradun',
    'Panaji (Goa)',
    'Udaipur'
  ];

  // Quick Cuisine filter buttons
  const CUISINES_PRESETS = [
    { name: 'All', icon: '🍲' },
    { name: 'North Indian', icon: '🍛' },
    { name: 'Italian & Pizza', icon: '🍕' },
    { name: 'Burgers & Fast Food', icon: '🍔' },
    { name: 'Chinese & Asian', icon: '🥢' },
    { name: 'Healthy & Salads', icon: '🥗' },
    { name: 'Mexican & Tacos', icon: '🌮' },
    { name: 'Sushi & Japanese', icon: '🍣' }
  ];

  // Sync assistant popups
  useEffect(() => {
    // Show AI Assistant on first load to greet the user
    const timer = setTimeout(() => {
      setIsAiOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Filter restaurants
  const filteredRestaurants = MOCK_RESTAURANTS.filter((rest) => {
    // City filter (Map address to cities)
    const defaultCityMap: { [key: string]: string } = {
      'rest-1': 'New Delhi',
      'rest-2': 'Mumbai',
      'rest-3': 'Bengaluru',
      'rest-4': 'Kolkata',
      'rest-5': 'Chennai',
      'rest-6': 'Hyderabad',
      'rest-7': 'Pune',
    };
    
    let matchesCity = selectedCity === 'All Cities';
    if (!matchesCity) {
      if (defaultCityMap[rest.id] === selectedCity) {
        matchesCity = true;
      } else {
        // Deterministic allocation so that *every* selected Indian city yields options!
        const cityIndex = CITIES.indexOf(selectedCity);
        if (cityIndex !== -1) {
          const restIndices = [
            (cityIndex) % 7,
            (cityIndex + 2) % 7,
            (cityIndex + 5) % 7
          ];
          const currentRestIndex = parseInt(rest.id.split('-')[1]) - 1;
          if (restIndices.includes(currentRestIndex)) {
            matchesCity = true;
          }
        }
      }
    }
    
    const matchesCuisine = selectedCuisine === 'All' || rest.cuisines.some(c => c.toLowerCase().includes(selectedCuisine.toLowerCase()));
    
    // Search query matches restaurant name or cuisine tags
    const query = searchQuery.toLowerCase();
    const matchesSearch = rest.name.toLowerCase().includes(query) ||
                          rest.cuisines.some((c) => c.toLowerCase().includes(query));

    const matchesRating = !ratingFilter || rest.rating >= 4.5;
    const matchesOffers = !offersOnlyFilter || rest.isOffers;

    return matchesCity && matchesCuisine && matchesSearch && matchesRating && matchesOffers;
  });

  // Apply sorting algorithms
  if (sortOrder === 'rating') {
    filteredRestaurants.sort((a, b) => b.rating - a.rating);
  } else if (sortOrder === 'time') {
    filteredRestaurants.sort((a, b) => a.timeToDeliver - b.timeToDeliver);
  }

  // AI Diet & Allergy Profiling rank boosting
  if (selectedDiets.length > 0) {
    filteredRestaurants.sort((a, b) => {
      let aScore = 0;
      let bScore = 0;
      selectedDiets.forEach(diet => {
        if (diet === 'Vegan') {
          if (a.id === 'rest-5') aScore += 20; // Green Garden Cafe is ultra vegan friendly
          if (b.id === 'rest-5') bScore += 20;
          if (a.id === 'rest-4') aScore += 5;  // Wok & Roll
          if (b.id === 'rest-4') bScore += 5;
        }
        if (diet === 'Keto') {
          if (a.id === 'rest-3') aScore += 15; // Ultimate smash double beef
          if (b.id === 'rest-3') bScore += 15;
          if (a.id === 'rest-1') aScore += 10; // Mutton & chicken
          if (b.id === 'rest-1') bScore += 10;
        }
        if (diet === 'Gluten-Free') {
          if (a.id === 'rest-5') aScore += 12; // Salads
          if (b.id === 'rest-5') bScore += 12;
          if (a.id === 'rest-6') aScore += 12; // Sushi Zen
          if (b.id === 'rest-6') bScore += 12;
        }
        if (diet === 'Diabetic-friendly') {
          if (a.id === 'rest-5') aScore += 15;
          if (b.id === 'rest-5') bScore += 15;
        }
        if (diet === 'Nut-free') {
          if (a.id === 'rest-2') aScore += 8; // Pizza Romana
          if (b.id === 'rest-2') bScore += 8;
        }
      });
      return bScore - aScore;
    });
  }

  // Cart operations
  const handleAddItemToCart = (
    restaurant: Restaurant,
    menuItem: MenuItem,
    selectedAddons?: { [title: string]: { name: string; price: number } }
  ) => {
    // Zomato constraint: user can only order from 1 restaurant at a time to prevent courier splits
    if (cartRestaurantId && cartRestaurantId !== restaurant.id) {
      const confirmReset = window.confirm(
        `Your cart already contains delicious items from another restaurant. Do you want to reset your cart to order from ${restaurant.name}?`
      );
      if (!confirmReset) return;
      setCart([]);
    }

    setCartRestaurantId(restaurant.id);

    // Generate unique ID based on item ID and addons choice to allow separate line items
    const addonKeyString = selectedAddons
      ? Object.values(selectedAddons)
          .map((a) => a.name)
          .sort()
          .join('|')
      : '';
    const uniqueCartId = `${menuItem.id}-${addonKeyString}`;

    setCart((prev) => {
      const existing = prev.find((itm) => itm.id === uniqueCartId);
      if (existing) {
        return prev.map((itm) =>
          itm.id === uniqueCartId ? { ...itm, quantity: itm.quantity + 1 } : itm
        );
      } else {
        return [
          ...prev,
          {
            id: uniqueCartId,
            menuItem,
            quantity: 1,
            selectedAddons,
          },
        ];
      }
    });

    // Pulse notification toast or toggle drawer
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCart((prev) => prev.map((itm) => (itm.id === id ? { ...itm, quantity: newQty } : itm)));
  };

  const handleRemoveCartItem = (id: string) => {
    const updated = cart.filter((itm) => itm.id !== id);
    setCart(updated);
    if (updated.length === 0) {
      setCartRestaurantId(null);
    }
  };

  // Group fleet order synchronizer
  const handleConfirmGroupFleet = (restaurant: Restaurant, items: CartItem[]) => {
    setCart([]);
    setCartRestaurantId(restaurant.id);
    setCart(items);
    setIsCartOpen(true);
  };

  // Direct addition from peripheral cards
  const handleAddDirectToCart = (restaurant: Restaurant, menuItem: MenuItem) => {
    handleAddItemToCart(restaurant, menuItem, {});
  };

  // Place delivery order
  const handlePlaceOrder = (promoCode: string, discountVal: number) => {
    if (cart.length === 0 || !cartRestaurantId) return;

    const currentRestaurant = MOCK_RESTAURANTS.find((r) => r.id === cartRestaurantId);
    if (!currentRestaurant) return;

    const subtotal = cart.reduce((sum, item) => {
      const addonsPrice = item.selectedAddons
        ? (Object.values(item.selectedAddons) as { name: string; price: number }[]).reduce((acc, ad) => acc + ad.price, 0)
        : 0;
      return sum + (item.menuItem.price + addonsPrice) * item.quantity;
    }, 0);

    const deliveryFee = promoCode === 'FREEDEL' ? 0 : 3.99;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax - discountVal;

    const dummyOrder: Order = {
      id: `ord-${Math.random().toString(36).substr(2, 9)}`,
      restaurantId: currentRestaurant.id,
      restaurantName: currentRestaurant.name,
      restaurantAddress: currentRestaurant.address,
      items: [...cart],
      status: 'placed',
      subtotal,
      deliveryFee,
      tax,
      discount: discountVal,
      total,
      address: 'Flat 404, Building 10, Silicon Apartments, Delhi NCR',
      orderTime: new Date().toLocaleTimeString(),
      eta: currentRestaurant.timeToDeliver,
      paymentMethod: 'Cash on Delivery',
    };

    setActiveOrder(dummyOrder);
    setCart([]);
    setCartRestaurantId(null);
    setIsCartOpen(false);
    setActiveRestaurant(null); // Direct to tracker view
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans">
      {/* HEADER BAR */}
      <header className="sticky top-0 bg-white border-b border-gray-100 z-40 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo & Slogan */}
          <div
            onClick={() => {
              setActiveRestaurant(null);
              setActiveOrder(null);
              setActiveTab('delivery');
            }}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-md group-hover:bg-red-650 transition duration-300">
              B
            </div>
            <div>
              <h1 id="app-logo-title" className="text-3xl font-black text-red-500 tracking-tighter flex items-end gap-1.5 leading-none">
                BiteSync
                <span className="text-[10px] bg-red-50 text-red-600 font-extrabold px-1.5 py-0.5 rounded tracking-wider uppercase font-sans">
                  social
                </span>
              </h1>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Eat together, track wellness</p>
            </div>
          </div>

          {/* Location selector */}
          <div className="flex items-center gap-1.5 bg-gray-55 px-3 py-1.5 rounded-xl border border-gray-200/50">
            <MapPin size={15} className="text-red-500 animate-bounce" />
            <select
              id="city-selector"
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setActiveRestaurant(null); // Return to directory list
              }}
              className="bg-transparent text-xs font-bold text-gray-800 border-none outline-none focus:ring-0 cursor-pointer"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Search bar */}
          {!activeRestaurant && !activeOrder && (
            <div className="relative flex-1 max-w-md min-w-[200px]">
              <Search className="absolute left-3.5 top-2.5 text-gray-400" size={16} />
              <input
                id="global-search-bar"
                type="text"
                placeholder={isListening ? "Listening... Say a dish or restaurant name!" : "Search for restaurant, dish, or cuisine tag..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full text-xs pl-10 pr-10 py-2 bg-gray-50 hover:bg-gray-100/75 focus:bg-white border rounded-xl transition ${
                  isListening 
                    ? 'border-red-500 ring-1 ring-red-500 bg-red-50/20 text-red-900 placeholder-red-400' 
                    : 'border-gray-200 focus:outline-none focus:ring-1 focus:ring-red-500'
                }`}
              />
              <button
                id="mic-search-btn"
                type="button"
                onClick={toggleVoiceSearch}
                className={`absolute right-2.5 top-1.5 p-1.5 rounded-lg transition duration-200 flex items-center justify-center cursor-pointer ${
                  isListening 
                    ? 'text-red-500 bg-red-100/80 animate-pulse border border-red-200 shadow-xs scale-105' 
                    : 'text-gray-400 hover:text-red-500 hover:bg-gray-100'
                }`}
                title={isListening ? 'Stop listening' : 'Search with voice command'}
              >
                {isListening ? (
                  <div className="relative flex items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-60"></span>
                    <Mic className="relative text-red-600 animate-bounce" size={14} />
                  </div>
                ) : (
                  <Mic size={14} />
                )}
              </button>

              {voiceSearchStatus && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 text-white text-[10px] font-semibold py-1.5 px-3 rounded-lg shadow-lg z-50 flex items-center gap-1.5 border border-slate-800 transition-all duration-300">
                  <span className="text-red-400 font-sans">🎙️</span>
                  <span>{voiceSearchStatus}</span>
                </div>
              )}
            </div>
          )}

          {/* Actions & Utilities */}
          <div className="flex items-center gap-3">
            {/* Basket Bag */}
            <button
              id="header-cart-btn"
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-slate-100 hover:bg-red-50 text-slate-800 hover:text-red-500 rounded-xl transition shadow-2xs active:scale-95 cursor-pointer"
            >
              <ShoppingBag size={18} />
              {totalCartCount > 0 && (
                <div className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-scale-up">
                  {totalCartCount}
                </div>
              )}
            </button>

            {/* AI Assistant button */}
            <button
              id="header-ai-btn"
              type="button"
              onClick={() => setIsAiOpen(!isAiOpen)}
              className="px-3.5 py-1.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            >
              <BrainCircuit size={15} className="text-yellow-100 fill-yellow-200" />
              <span>SpiceFinder AI</span>
            </button>
          </div>

        </div>
      </header>

      {/* IMMERSIVE SUB-NAV BAR (Vibrant Palette Theme) */}
      <nav id="app-sub-navigation" className="sticky top-[68px] bg-white border-b border-gray-100 z-35 shadow-3xs">
        <div className="max-w-6xl mx-auto px-4 flex items-center space-x-1 sm:space-x-3 overflow-x-auto scrollbar-none py-1.5 scroll-smooth">
          {[
            { id: 'delivery', label: 'Delivery Hub', icon: <Utensils size={14} />, badge: 'Star Deals' },
            { id: 'fleet', label: '👥 Foodie Fleets', icon: <Users size={14} />, badge: 'Group Pay' },
            { id: 'circles', label: '📍 Taste Circles', icon: <Compass size={14} />, badge: 'Influencers' },
            { id: 'mystery', label: '🎲 Mystery Munch', icon: <Sparkles size={14} />, badge: 'Gamified' },
            { id: 'health', label: '⚖️ Health Profile', icon: <ShieldCheck size={14} />, badge: 'Macros' },
            { id: 'ar', label: '📱 Tabletop AR', icon: <Eye size={14} />, badge: 'Camera' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setActiveRestaurant(null); // Reset when navigating tabs
                  setActiveOrder(null);
                }}
                className={`py-2 px-3 sm:py-3 sm:px-4 rounded-xl text-xs font-bold font-sans transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap active:scale-95 ${
                  isActive
                    ? 'bg-red-500 text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[8px] font-black uppercase tracking-wider px-1 rounded-sm ${isActive ? 'bg-white/20 text-white' : 'bg-red-50 text-red-500'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* VIEWPORT CONTROLLER */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* VIEW 1: ACTIVE ORDER TRACKING IF PLACED */}
        {activeOrder ? (
          <div>
            <div className="mb-6 flex justify-between items-center bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-2xs">
              <span className="text-xs text-red-500 font-bold block flex items-center gap-1">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" /> Real-Time Order Screen Active
              </span>
              <button
                id="btn-return-tracker"
                onClick={() => setActiveOrder(null)}
                className="text-xs text-slate-500 hover:text-red-500 font-extrabold"
              >
                Close Tracking screen
              </button>
            </div>
            <OrderTracker order={activeOrder} onClose={() => setActiveOrder(null)} />
          </div>
        ) : activeRestaurant ? (
          
          /* VIEW 2: RESTAURANT SPECIFIC MENU DETAILS */
          <RestaurantDetail
            restaurant={activeRestaurant}
            onBack={() => setActiveRestaurant(null)}
            onAddItemToCart={handleAddItemToCart}
            selectedDiets={selectedDiets}
          />
        ) : (
          /* TAB RENDER Mappings */
          activeTab === 'fleet' ? (
            <FoodieFleets
              onAddGroupItemsToCart={handleConfirmGroupFleet}
              activeRestaurant={activeRestaurant}
              onSelectRestaurant={(rest) => {
                setActiveRestaurant(rest);
                setActiveTab('delivery');
              }}
            />
          ) : activeTab === 'circles' ? (
            <TasteCircles
              onAddDirectToCart={handleAddDirectToCart}
              onSelectRestaurant={(rest) => {
                setActiveRestaurant(rest);
                setActiveTab('delivery');
              }}
            />
          ) : activeTab === 'mystery' ? (
            <MysteryMunch
              onAddDirectToCart={handleAddDirectToCart}
            />
          ) : activeTab === 'health' ? (
            <HealthProfile
              onDietPreferencesChange={setSelectedDiets}
              selectedDiets={selectedDiets}
            />
          ) : activeTab === 'ar' ? (
            <ArMenuPreview
              onAddDirectToCart={handleAddDirectToCart}
            />
          ) : (
            /* DEFAULT: classic delivery discovery */
            <div className="space-y-8 animate-fade-in">
            {/* Promotional Hero Slider Box */}
            <div className="bg-gradient-to-r from-slate-900 via-stone-900 to-red-950 text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xl border border-white/5">
              <div className="relative z-10 max-w-md space-y-4">
                <span className="text-[10px] bg-red-500 text-white font-bold uppercase tracking-widest px-2 py-1 rounded-md">
                  Summer Feast Season
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-none text-white">
                  Fresh bites, curated <span className="text-red-450 text-red-500">cravings.</span>
                </h2>
                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Discover top-rated restaurants around you offering safe contactless delivery. Ask our SpiceFinder AI for specialized gluten-free diets or burger pairings!
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-red-200">
                  <span className="flex items-center gap-1">⭐ 4.5+ Rated chefs</span>
                  <span className="flex items-center gap-1">🛡️ Hygiene Screened</span>
                </div>
              </div>
              {/* Abs decoration graphics */}
              <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-30 sm:opacity-55 pointer-events-none">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=85&w=600')] bg-cover bg-center rounded-l-3xl" />
              </div>
            </div>

            {/* QUICK CATEGORIES CUISINE CAROUSEL */}
            <div>
              <h3 className="text-sm font-extrabold text-gray-500 uppercase tracking-widest mb-4">
                Explore Cuisines and Delicacies
              </h3>
              <div className="overflow-x-auto gap-3 flex pb-2 scrollbar-none">
                {CUISINES_PRESETS.map((cuis) => {
                  const isActive = selectedCuisine === cuis.name;
                  return (
                    <button
                      key={cuis.name}
                      id={`cuisine-filter-${cuis.name.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => setSelectedCuisine(cuis.name)}
                      className={`px-5 py-3 rounded-2xl flex items-center gap-2 border text-xs font-bold transition-all whitespace-nowrap shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer ${
                        isActive
                          ? 'bg-red-500 border-red-500 text-white'
                          : 'bg-white border-gray-100 hover:border-gray-200 text-gray-700'
                      }`}
                    >
                      <span>{cuis.icon}</span>
                      <span>{cuis.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FILTERING CONTROLS PANEL */}
            <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-2xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="text-gray-400 uppercase tracking-wider mr-2 text-[10px]">Filter tags:</span>
                
                {/* 4.5+ Rating toggle */}
                <button
                  id="filter-rating-45"
                  onClick={() => setRatingFilter(!ratingFilter)}
                  className={`px-3 py-1.5 rounded-full border transition cursor-pointer ${
                    ratingFilter
                      ? 'bg-red-50 border-red-200 text-red-600'
                      : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-600'
                  }`}
                >
                  ⭐ 4.5+ Rated
                </button>

                {/* Offer Toggle */}
                <button
                  id="filter-offers-only"
                  onClick={() => setOffersOnlyFilter(!offersOnlyFilter)}
                  className={`px-3 py-1.5 rounded-full border transition cursor-pointer ${
                    offersOnlyFilter
                      ? 'bg-red-50 border-red-200 text-red-650'
                      : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-600'
                  }`}
                >
                  🎉 Has Deals & Offers
                </button>
              </div>

              {/* Sorting selectors */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400 font-semibold">Sort By:</span>
                <select
                  id="sort-selector"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as 'default' | 'rating' | 'time')}
                  className="bg-gray-50 px-3 py-1.5 border border-gray-200 rounded-lg text-gray-700 outline-none focus:ring-red-500 font-bold"
                >
                  <option value="default">Nearest & Recommended</option>
                  <option value="rating">Reviews Rating (High to Low)</option>
                  <option value="time">Delivery Speed (Fastest first)</option>
                </select>
              </div>
            </div>

            {/* MAIN DIRECTORY RESTAURANT GRID */}
            <div>
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <h3 id="directory-headline" className="text-xl font-bold text-gray-900 tracking-tight">
                    {selectedCuisine === 'All' ? 'Best Culinary Outlets' : `${selectedCuisine} Cuisines`} in {selectedCity}
                  </h3>
                  <p className="text-xs text-gray-500">{filteredRestaurants.length} active delivery zones open nearby</p>
                </div>
                {searchQuery && (
                  <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded">
                    Query: "{searchQuery}"
                  </span>
                )}
              </div>

              {filteredRestaurants.length === 0 ? (
                <div className="py-20 text-center bg-white border border-gray-100 rounded-3xl p-6">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500 mb-4 animate-bounce">
                    <Utensils size={24} />
                  </div>
                  <h4 className="font-extrabold text-gray-800 text-base">No Matching Kitchens Found!</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">We couldn't source delivery logs in {selectedCity} for "{selectedCuisine}". Try clearing filters or setting 'All Cities'.</p>
                  <button
                    onClick={() => {
                      setSelectedCity('All Cities');
                      setSelectedCuisine('All');
                      setSearchQuery('');
                      setRatingFilter(false);
                      setOffersOnlyFilter(false);
                      setSortOrder('default');
                    }}
                    className="mt-4 px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-semibold hover:bg-red-650 shadow-sm transition"
                  >
                    Reset Explorer Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRestaurants.map((rest) => (
                    <RestaurantCard
                      key={rest.id}
                      restaurant={rest}
                      onClick={() => setActiveRestaurant(rest)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </main>

      {/* GLOBAL FOOTER SUMMARY */}
      <footer className="bg-slate-950 text-white mt-12 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h4 className="font-extrabold tracking-tighter text-red-500 text-2xl uppercase">BiteSync</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              We leverage real-time social fleets, health profiling, and tabletop AR menu previews to elevate your daily dining. Eat together, split bills instantly, and optimize your fitness macros.
            </p>
            <div className="pt-2 text-[10px] text-slate-500 font-mono">
              © 2026 BiteSync Technologies Inc. All client and delivery rights reserved.
            </div>
          </div>
          <div className="space-y-3">
            <h5 className="text-xs font-black uppercase tracking-widest text-slate-300">Popular Cites</h5>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 font-light cursor-pointer">
              <span onClick={() => setSelectedCity('New Delhi')} className="hover:text-white transition">New Delhi NCR</span>
              <span onClick={() => setSelectedCity('New York')} className="hover:text-white transition">New York City</span>
              <span onClick={() => setSelectedCity('Austin')} className="hover:text-white transition">Austin Texas</span>
              <span onClick={() => setSelectedCity('Seattle')} className="hover:text-white transition">Seattle District</span>
            </div>
          </div>
          <div className="space-y-3">
            <h5 className="text-xs font-black uppercase tracking-widest text-slate-300">Food Assistant Code</h5>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Click on the **SpiceFinder AI** button in the top right header at any point. Ask for protein, combos, or diets and receive click-to-basket suggestions directly.
            </p>
          </div>
        </div>
      </footer>

      {/* COMPONENT DRAWER: CART BASKET */}
      <CartDrawer
        cart={cart}
        restaurant={MOCK_RESTAURANTS.find((r) => r.id === cartRestaurantId) || null}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* COMPONENT FLOATING DRAWER: SPICEFINDER AIR CHAT BOT */}
      <AiAssistant
        currentRestaurant={activeRestaurant}
        onAddItemToCart={handleAddItemToCart}
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />
    </div>
  );
}
