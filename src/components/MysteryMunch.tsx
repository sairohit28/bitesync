import React, { useState, useEffect } from 'react';
import { HelpCircle, Sparkles, Coins, HelpCircle as HelpIcon, ArrowRight, RefreshCcw, Star, ShoppingBag } from 'lucide-react';
import { Restaurant, MenuItem } from '../types';
import { MOCK_RESTAURANTS } from '../mockData';

interface MysteryMunchProps {
  onAddDirectToCart: (restaurant: Restaurant, item: MenuItem) => void;
}

export default function MysteryMunch({ onAddDirectToCart }: MysteryMunchProps) {
  const [budget, setBudget] = useState<number>(600);
  const [selectedCuisine, setSelectedCuisine] = useState<string>('All');
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [chosenDish, setChosenDish] = useState<{ restaurant: Restaurant; item: MenuItem } | null>(null);

  // Filter available candidate items from our system
  const getCandidateDishes = () => {
    let list: { restaurant: Restaurant; item: MenuItem }[] = [];
    
    MOCK_RESTAURANTS.forEach((rest) => {
      // Cuisine match
      const cuisineMatches = selectedCuisine === 'All' || rest.cuisines.some(c => c.toLowerCase().includes(selectedCuisine.toLowerCase()));
      
      if (cuisineMatches) {
        rest.menu.forEach((item) => {
          if (item.price <= budget) {
            list.push({ restaurant: rest, item });
          }
        });
      }
    });

    // Fallbacks if list is empty
    if (list.length === 0) {
      MOCK_RESTAURANTS.forEach(rest => {
        rest.menu.forEach(item => {
          list.push({ restaurant: rest, item });
        });
      });
    }

    return list;
  };

  const handleStartSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setChosenDish(null);

    // Filter candidate lists
    const candidates = getCandidateDishes();
    if (candidates.length === 0) {
      setIsSpinning(false);
      return;
    }

    // Pick a lucky dish ahead of time
    const luckyObj = candidates[Math.floor(Math.random() * candidates.length)];

    // Target a solid rotation amount (3 to 6 full circles + extra offset)
    const extraFlips = 3 + Math.floor(Math.random() * 4);
    const degreeIncrement = (extraFlips * 360) + Math.floor(Math.random() * 360);
    const targetRot = rotation + degreeIncrement;

    setRotation(targetRot);

    // Wait for the transition to finish (3000ms duration)
    setTimeout(() => {
      setIsSpinning(false);
      setChosenDish(luckyObj);
    }, 3000);
  };

  // Slices for visual placeholder representation
  const defaultSlices = [
    { label: 'Woodfired Pizza', color: 'fill-red-500' },
    { label: 'Smash Burger', color: 'fill-orange-500' },
    { label: 'Lentil Veg Burger', color: 'fill-amber-500' },
    { label: 'Spicy Avocado Toast', color: 'fill-emerald-500' },
    { label: 'Mutton Biryani', color: 'fill-purple-500' },
    { label: 'Tuna Maki Roll', color: 'fill-blue-500' },
    { label: 'Warm Fudge Shake', color: 'fill-rose-500' },
    { label: 'Xiao Long Bao', color: 'fill-yellow-500' }
  ];

  return (
    <div id="mystery-munch-page" className="max-w-5xl mx-auto space-y-6 py-4 animate-fade-in">
      
      {/* Intro section */}
      <div className="bg-gradient-to-r from-orange-500 through-red-500 to-amber-500 p-6 rounded-3xl text-white shadow-xs">
        <span className="text-[10px] bg-white/25 text-white font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider w-max block mb-2">
          Smart Gamified UX
        </span>
        <h2 className="text-3xl font-black tracking-tight leading-none text-white">
          Mystery Munch <span className="text-amber-200">Blind Box</span> Wheel.
        </h2>
        <p className="text-xs text-white/90 font-light mt-1.5 leading-relaxed max-w-xl">
          Indecisive group plate? Shake up your ordering. Dial in your max budget per serving and culinary preferences, and let the BiteSync algorithm unbox a delicious chef selection for you!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* LEFT PANEL: Filters and wheel */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-3xs flex flex-col items-center justify-center space-y-6">
          <h3 className="text-sm font-black text-gray-950 text-center tracking-tight block w-full">Config Your Hunger Parameters</h3>
          
          <div className="grid grid-cols-2 gap-4 w-full">
            
            {/* Price block */}
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Max Serving Cost</span>
              <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-200 p-2.5 rounded-xl">
                <Coins size={14} className="text-amber-500" />
                <select
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="bg-transparent border-none text-xs font-bold text-gray-800 outline-none w-full"
                >
                  <option value={300}>Under ₹300</option>
                  <option value={450}>Under ₹450</option>
                  <option value={600}>Under ₹600</option>
                  <option value={1500}>Under ₹1500 (Gluxury)</option>
                </select>
              </div>
            </div>

            {/* Cuisine choice */}
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Cuisine Theme</span>
              <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-200 p-2.5 rounded-xl">
                <Sparkles size={14} className="text-red-500" />
                <select
                  value={selectedCuisine}
                  onChange={(e) => setSelectedCuisine(e.target.value)}
                  className="bg-transparent border-none text-xs font-bold text-gray-800 outline-none w-full"
                >
                  <option value="All">Anything Tasty</option>
                  <option value="Indian">North Indian Curry</option>
                  <option value="pizza">Italian Pizzas & Pastas</option>
                  <option value="burger">Burgers & Wings</option>
                  <option value="asian">Asian Noodles & Woks</option>
                  <option value="healthy">Salads & Quinoa Bowls</option>
                  <option value="sushi">Japanese & Sushi Rolls</option>
                  <option value="mexican">Mexican Tacos & Birria</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Wheel Graphic wrapper */}
          <div className="relative w-64 h-64 flex items-center justify-center pt-2">
            
            {/* Pointer peg */}
            <div className="absolute top-0 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-red-650 z-30 filter drop-shadow-md" />

            {/* SVG circle rotation */}
            <div
              className="w-full h-full rounded-full transition-transform ease-out duration-3000 filter drop-shadow-lg"
              style={{
                transform: `rotate(${rotation}deg)`,
                pointerEvents: isSpinning ? 'none' : 'auto'
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {defaultSlices.map((slice, index) => {
                  const angle = 360 / defaultSlices.length;
                  const startAngle = index * angle;
                  const endAngle = (index + 1) * angle;

                  // Convert polar back to cartesian coordinates helpers
                  const radStart = (startAngle - 90) * Math.PI / 180;
                  const radEnd = (endAngle - 90) * Math.PI / 180;

                  const x1 = 100 + 100 * Math.cos(radStart);
                  const y1 = 100 + 100 * Math.sin(radStart);
                  const x2 = 100 + 100 * Math.cos(radEnd);
                  const y2 = 100 + 100 * Math.sin(radEnd);

                  // Rotation labels
                  const midAngle = startAngle + (angle / 2);
                  const radLabel = (midAngle - 90) * Math.PI / 180;
                  const lx = 100 + 65 * Math.cos(radLabel);
                  const ly = 100 + 65 * Math.sin(radLabel);

                  return (
                    <g key={index}>
                      {/* Pie slice segment path */}
                      <path
                        d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`}
                        className={`${slice.color} hover:opacity-90 transition-opacity stroke-white/20 stroke-1`}
                      />
                      
                      {/* White text labels */}
                      <text
                        x={lx}
                        y={ly}
                        className="text-[6.5px] font-black fill-white text-center"
                        textAnchor="middle"
                        transform={`rotate(${midAngle + 90}, ${lx}, ${ly})`}
                      >
                        {slice.label}
                      </text>
                    </g>
                  );
                })}

                {/* Inner hub */}
                <circle cx="100" cy="100" r="18" fill="white" className="shadow-lg" />
                <circle cx="100" cy="100" r="14" fill="#ef4444" />
              </svg>
            </div>

            {/* Overlaid Center Spark Button to spin */}
            <button
              type="button"
              onClick={handleStartSpin}
              disabled={isSpinning}
              className={`absolute w-12 h-12 rounded-full cursor-pointer z-40 text-white flex items-center justify-center font-black text-xs shadow-md transition-all ${
                isSpinning ? 'bg-gray-400 font-medium scale-95 pointer-events-none' : 'bg-red-500 hover:bg-red-600 hover:scale-105 active:scale-95'
              }`}
            >
              {isSpinning ? '...' : 'SPIN'}
            </button>
          </div>

          <div className="text-center font-medium text-xs text-gray-400 pt-1">
            {isSpinning ? '🔥 Shuffling culinary coordinates...' : 'Give the wheel a spin to unbox luck!'}
          </div>
        </div>

        {/* RIGHT PANEL: Unboxed results matching constraints */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">Unboxed Dish Box</h3>

          {chosenDish ? (
            <div className="bg-white border-2 border-red-200 rounded-3xl p-6 shadow-md space-y-5 animate-scale-up text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600 animate-bounce">
                <Sparkles size={32} />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] bg-red-50 text-red-700 uppercase font-black tracking-widest px-2.5 py-0.5 rounded-full inline-block">
                  Lucky Match Found!
                </span>
                <h4 className="text-xl font-black text-gray-950 tracking-tight">{chosenDish.item.name}</h4>
                <p className="text-xs text-slate-500">{chosenDish.item.description}</p>
              </div>

              {/* Dish details snippet */}
              <div className="grid grid-cols-2 gap-2 border-y border-gray-100 py-3 text-xs">
                <div className="text-left">
                  <span className="text-[9px] font-bold text-gray-400 block uppercase">Restaurant</span>
                  <p className="font-extrabold text-gray-900 truncate">{chosenDish.restaurant.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-gray-400 block uppercase">Price</span>
                  <p className="font-black text-red-500 font-mono text-sm">₹{chosenDish.item.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Mock Nutritional profile (Macro Tracker integration) */}
              <div className="bg-slate-50 border border-gray-100 p-3 rounded-2xl space-y-2 text-left">
                <span className="text-[9px] font-bold text-gray-400 uppercase block tracking-wider">Macronutrients Estimator</span>
                <div className="grid grid-cols-4 gap-1 text-center">
                  <div className="bg-white p-1.5 rounded-lg border border-gray-100">
                    <span className="text-[8px] text-gray-450 block">Calories</span>
                    <span className="text-[11px] font-extrabold font-mono text-gray-900">
                      {chosenDish.item.isVeg ? 420 : 640} kcal
                    </span>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg border border-gray-100">
                    <span className="text-[8px] text-emerald-600 block">Protein</span>
                    <span className="text-[11px] font-extrabold font-mono text-emerald-700">
                      {chosenDish.item.isVeg ? '14g' : '32g'}
                    </span>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg border border-gray-100">
                    <span className="text-[8px] text-amber-600 block">Carbs</span>
                    <span className="text-[11px] font-extrabold font-mono text-amber-700">
                      {chosenDish.item.isVeg ? '48g' : '38g'}
                    </span>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg border border-gray-100">
                    <span className="text-[8px] text-rose-600 block">Fats</span>
                    <span className="text-[11px] font-extrabold font-mono text-rose-700">
                      {chosenDish.item.isVeg ? '12g' : '22g'}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleStartSpin}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
                >
                  <RefreshCcw size={13} />
                  <span>Spin Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddDirectToCart(chosenDish.restaurant, chosenDish.item);
                    alert(`Superb! Unboxed ${chosenDish.item.name} (₹${chosenDish.item.price}) added directly to your cart!`);
                  }}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
                >
                  <ShoppingBag size={13} />
                  <span>Unbox to Cart</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center text-gray-400 space-y-3">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-350">
                <HelpCircle size={20} />
              </div>
              <p className="text-xs font-bold text-gray-500">No active unboxing has run yet</p>
              <p className="text-[10px] text-gray-400">Click the center SPIN button on the wheel. Our custom algorithm will match your budget and discover a spectacular dish recommendation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
