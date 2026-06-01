import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, Utensils, Search, Flame, Leaf, ShoppingCart, Plus, Check, MessageSquare, Info, Camera, ThumbsUp } from 'lucide-react';
import { Restaurant, MenuItem, Review } from '../types';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
  onAddItemToCart: (restaurant: Restaurant, menuItem: MenuItem, selectedAddons?: { [title: string]: { name: string; price: number } }) => void;
  selectedDiets?: string[];
}

// Utility to generate estimated macros for menu items
const getMacrosForMenuItem = (item: MenuItem) => {
  const isVeg = item.isVeg;
  const nameLower = item.name.toLowerCase();
  
  let protein = isVeg ? 14 : 28;
  let carbs = isVeg ? 45 : 22;
  let fats = isVeg ? 12 : 24;
  let calories = isVeg ? 340 : 420;

  if (nameLower.includes('pizza') || nameLower.includes('bread') || nameLower.includes('naan')) {
    protein = isVeg ? 11 : 18;
    carbs = 72;
    fats = 14;
    calories = 480;
  } else if (nameLower.includes('salad') || nameLower.includes('bowl') || nameLower.includes('greens')) {
    protein = isVeg ? 12 : 24;
    carbs = 26;
    fats = 10;
    calories = 240;
  } else if (nameLower.includes('mutton') || nameLower.includes('beef') || nameLower.includes('chicken')) {
    protein = 32;
    carbs = 12;
    fats = 26;
    calories = 490;
  } else if (nameLower.includes('shake') || nameLower.includes('gulab') || nameLower.includes('tiramisu') || nameLower.includes('mochi')) {
    protein = 6;
    carbs = 68;
    fats = 22;
    calories = 520;
  }

  return { protein, carbs, fats, calories };
};

// Utility to compute diet allergy conflicts
const getDietAlerts = (item: MenuItem, activeDiets: string[] = []) => {
  const alerts: { text: string; isConflict: boolean }[] = [];
  const nameL = item.name.toLowerCase();
  const descL = item.description.toLowerCase();

  activeDiets.forEach(diet => {
    if (diet === 'Vegan') {
      if (!item.isVeg) {
        alerts.push({ text: '⚠️ Contains Meat (Vegan Conflict)', isConflict: true });
      } else if (descL.includes('butter') || descL.includes('cream') || descL.includes('cheese') || descL.includes('egg') || nameL.includes('paneer')) {
        alerts.push({ text: '⚠️ Check Dairy/Eggs (Vegan Alert)', isConflict: true });
      } else {
        alerts.push({ text: '🌱 Vegan Compatible', isConflict: false });
      }
    }

    if (diet === 'Gluten-Free') {
      if (nameL.includes('naan') || nameL.includes('bread') || nameL.includes('pizza') || nameL.includes('wheat') || nameL.includes('pasta') || nameL.includes('fettuccine')) {
        if (nameL.includes('gluten-free')) {
          alerts.push({ text: '🌾 Gluten-Free Certified', isConflict: false });
        } else {
          alerts.push({ text: '⚠️ Contains Wheat/Gluten (Conflict)', isConflict: true });
        }
      } else {
        alerts.push({ text: '🌾 Gluten-Free Choice', isConflict: false });
      }
    }

    if (diet === 'Keto') {
      const macros = getMacrosForMenuItem(item);
      if (macros.carbs > 30) {
        alerts.push({ text: '⚠️ High Carbs (Keto Conflict)', isConflict: true });
      } else if (macros.protein >= 20 || descL.includes('avocado') || nameL.includes('beef') || nameL.includes('chicken')) {
        alerts.push({ text: '🥩 Keto Premium Source', isConflict: false });
      }
    }

    if (diet === 'Diabetic-friendly') {
      if (nameL.includes('sweet') || nameL.includes('syrup') || nameL.includes('dessert') || nameL.includes('tiramisu') || nameL.includes('shake') || nameL.includes('gulab') || nameL.includes('mochi')) {
        alerts.push({ text: '⚠️ High Glycemic Sugar (Diabetic Conflict)', isConflict: true });
      } else {
        alerts.push({ text: '🩸 Low Glycemic Index', isConflict: false });
      }
    }

    if (diet === 'Nut-free') {
      if (descL.includes('peanut') || descL.includes('cashew') || descL.includes('almond') || descL.includes('walnut') || descL.includes('nut')) {
        alerts.push({ text: '⚠️ Allergen Warning: Contains Nuts', isConflict: true });
      } else {
        alerts.push({ text: '🥜 Nut-Safe', isConflict: false });
      }
    }
  });

  return alerts;
};

export default function RestaurantDetail({
  restaurant,
  onBack,
  onAddItemToCart,
  selectedDiets = []
}: RestaurantDetailProps) {
  const [activeTab, setActiveTab] = useState<'menu' | 'reviews' | 'about'>('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<{ [title: string]: { name: string; price: number } }>({});

  // Review submission state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [localReviews, setLocalReviews] = useState<Review[]>(restaurant.reviews);

  // Group menu categories
  const categories = Array.from(new Set(restaurant.menu.map((itm) => itm.category)));

  // Filter menu items by search + veg
  const filteredMenu = restaurant.menu.filter((itm) => {
    const matchesSearch = itm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          itm.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVeg = !vegOnly || itm.isVeg;
    return matchesSearch && matchesVeg;
  });

  const handleOpenAddonModal = (item: MenuItem) => {
    if (item.addons && item.addons.length > 0) {
      setCustomizingItem(item);
      const initialAddons: { [title: string]: { name: string; price: number } } = {};
      item.addons.forEach((ad) => {
        initialAddons[ad.title] = ad.choices[0]; // default to first selection
      });
      setSelectedAddons(initialAddons);
    } else {
      // Direct add to cart
      onAddItemToCart(restaurant, item);
    }
  };

  const handleConfirmCustomization = () => {
    if (customizingItem) {
      onAddItemToCart(restaurant, customizingItem, selectedAddons);
      setCustomizingItem(null);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;

    const newReview: Review = {
      id: `rev-usr-${Date.now()}`,
      author: reviewAuthor,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    const updatedReviews = [newReview, ...localReviews];
    setLocalReviews(updatedReviews);

    // Recalculate rating
    const avgRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
    restaurant.rating = parseFloat(avgRating.toFixed(1));
    restaurant.reviewsCount = updatedReviews.length;

    // Reset inputs
    setReviewAuthor('');
    setReviewRating(5);
    setReviewComment('');
  };

  return (
    <div id={`restaurant-details-${restaurant.id}`} className="max-w-4xl mx-auto px-4 py-6 bg-white rounded-3xl shadow-xs border border-gray-100 animate-fade-in">
      {/* Back button */}
      <button
        id="btn-back-to-explore"
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 mb-6 group cursor-pointer transition-colors"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Restaurants
      </button>

      {/* Header Banner */}
      <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 bg-gray-50">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex flex-col justify-end p-6 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {restaurant.cuisines.map((c, i) => (
              <span key={i} className="text-xs bg-white/20 backdrop-blur-md text-white font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {c}
              </span>
            ))}
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-2">{restaurant.name}</h2>
          <p className="text-xs text-stone-200 font-light mb-4 flex items-center gap-1.5">
            <Utensils size={14} className="text-stone-300" />
            {restaurant.address}
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-4 text-center">
            <div>
              <span className="text-xs text-stone-300 block mb-0.5">Rating</span>
              <span className="text-lg font-bold flex items-center justify-center gap-1">
                {restaurant.rating} ★
                <span className="text-xs text-stone-300 font-normal">({restaurant.reviewsCount})</span>
              </span>
            </div>
            <div>
              <span className="text-xs text-stone-300 block mb-0.5">Delivery Time</span>
              <span className="text-lg font-bold flex items-center justify-center gap-1">
                <Clock size={16} /> {restaurant.timeToDeliver} mins
              </span>
            </div>
            <div>
              <span className="text-xs text-stone-300 block mb-0.5">Cost</span>
              <span className="text-lg font-bold">${restaurant.costForTwo} for 2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Offers Banner if present */}
      {restaurant.isOffers && restaurant.promoText && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center justify-between mb-6 shadow-2xs">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <div>
              <p className="font-bold text-red-800 text-sm">Special Discount Applied!</p>
              <p className="text-xs text-red-650 font-medium">{restaurant.promoText}</p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold bg-red-550 text-white px-2 py-1 rounded">
            {restaurant.promoText.split('|')[1]?.trim() || 'AUTOMATIC'}
          </span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-100 gap-6 mb-6">
        <button
          id="tab-view-menu"
          onClick={() => setActiveTab('menu')}
          className={`pb-3 text-sm font-bold tracking-tight cursor-pointer transition-all border-b-2 ${
            activeTab === 'menu'
              ? 'border-red-500 text-red-500 font-black'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Order Food Online
        </button>
        <button
          id="tab-view-reviews"
          onClick={() => setActiveTab('reviews')}
          className={`pb-3 text-sm font-bold tracking-tight cursor-pointer transition-all border-b-2 ${
            activeTab === 'reviews'
              ? 'border-red-500 text-red-500 font-black'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Guest Reviews ({localReviews.length})
        </button>
        <button
          id="tab-view-about"
          onClick={() => setActiveTab('about')}
          className={`pb-3 text-sm font-bold tracking-tight cursor-pointer transition-all border-b-2 ${
            activeTab === 'about'
              ? 'border-red-500 text-red-500 font-black'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          Info & Care
        </button>
      </div>

      {/**************** TAB 1: MENU VIEW *****************/}
      {activeTab === 'menu' && (
        <div>
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 text-gray-400" size={16} />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search appetizing dishes inside menu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 hover:bg-gray-100/75 focus:bg-white border border-gray-200 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm rounded-xl transition-all"
              />
            </div>

            {/* Veg Switch */}
            <div className="flex items-center justify-between sm:justify-start gap-3 bg-red-50/50 border border-gray-100 p-2 rounded-xl shrink-0">
              <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                <Leaf size={14} className="text-emerald-600 fill-emerald-600" /> Veg Only
              </span>
              <button
                id="toggle-veg-filter"
                type="button"
                onClick={() => setVegOnly(!vegOnly)}
                className={`w-11 h-6 rounded-full p-0.5 transition-all duration-300 ${
                  vegOnly ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 ${
                    vegOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Categorized Dishes */}
          <div className="space-y-8">
            {categories.map((cat, i) => {
              const catItems = filteredMenu.filter((itm) => itm.category === cat);
              if (catItems.length === 0) return null;

              return (
                <div key={i} className="border-b border-gray-50 pb-6 last:border-b-0">
                  <h3 className="text-lg font-extrabold text-gray-900 border-l-4 border-red-500 pl-3 mb-4">
                    {cat} <span className="text-xs text-gray-400 font-mono">({catItems.length})</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {catItems.map((item) => {
                      const macros = getMacrosForMenuItem(item);
                      const activeAlerts = getDietAlerts(item, selectedDiets);
                      
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col sm:flex-row gap-4 p-3 hover:bg-slate-50/80 rounded-xl border border-transparent hover:border-gray-100 transition-all"
                        >
                          {/* Food Type Indicator and Info */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className={`w-4 h-4 border-2 flex items-center justify-center p-0.5 rounded-sm ${item.isVeg ? 'border-emerald-600' : 'border-red-600'}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                                </span>
                                {item.isBestSeller && (
                                  <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
                                    Bestseller
                                  </span>
                                )}
                                {item.rating && (
                                  <span className="text-[10px] bg-sky-50 text-sky-800 font-bold px-1 py-0.5 rounded flex items-center gap-0.5">
                                    ★ {item.rating}
                                  </span>
                                )}

                                {/* Diet alerts */}
                                {activeAlerts.map((al, alIdx) => (
                                  <span
                                    key={alIdx}
                                    className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                                      al.isConflict
                                        ? 'bg-rose-50 text-rose-700 border border-rose-100'
                                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                    }`}
                                  >
                                    {al.text}
                                  </span>
                                ))}
                              </div>
                              <h4 id={`dish-title-${item.id}`} className="font-bold text-gray-950 text-base">{item.name}</h4>
                              <span className="text-sm font-bold text-gray-800 block mt-0.5">₹{item.price.toFixed(2)}</span>
                              <p className="text-xs text-gray-500 mt-1 line-clamp-2 pr-4">{item.description}</p>

                              {/* Display macros panel */}
                              <div className="flex items-center gap-2.5 mt-2 text-[9px] font-bold text-gray-500 font-mono">
                                <span className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-gray-700">⚡ {macros.calories} kcal</span>
                                <span className="text-emerald-700">🥩 P: {macros.protein}g</span>
                                <span className="text-amber-700">🥖 C: {macros.carbs}g</span>
                                <span className="text-rose-700">🥑 F: {macros.fats}g</span>
                              </div>
                            </div>
                          </div>

                          {/* Image + Add button */}
                          <div className="relative w-full sm:w-28 h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0 self-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <button
                              id={`add-btn-${item.id}`}
                              type="button"
                              onClick={() => handleOpenAddonModal(item)}
                              className="absolute bottom-2 inset-x-2 py-1.5 bg-white border border-red-200 hover:bg-red-50 text-red-500 hover:text-red-650 font-bold text-xs rounded-lg shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-all text-center"
                            >
                              <Plus size={14} className="fill-red-500" />
                              {item.addons ? 'CUSTOMIZE' : 'ADD'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {filteredMenu.length === 0 && (
              <div className="py-12 text-center bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-gray-500 text-sm font-medium">We couldn't find any appetizing elements matching "{searchTerm}".</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setVegOnly(false);
                  }}
                  className="mt-3 text-xs font-bold text-red-500 hover:underline hover:text-red-600"
                >
                  Clear all search filters
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/**************** TAB 2: REVIEWS VIEW *****************/}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          {/* Form to submit review */}
          <div className="bg-slate-50 border border-gray-100 p-5 rounded-2xl shadow-2xs">
            <h4 className="font-bold text-gray-900 text-sm mb-3">Add Your Food Experience</h4>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 block mb-1 font-semibold">Your Name</label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    placeholder="Enter name"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1 font-semibold">Your Rating</label>
                  <select
                    id="review-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(parseInt(e.target.value))}
                    className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 - Exceptional)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 - Very Tasty)</option>
                    <option value={3}>⭐⭐⭐ (3 - Average)</option>
                    <option value={2}>⭐⭐ (2 - Subpar)</option>
                    <option value={1}>⭐ (1 - Unacceptable)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1 font-semibold">Your Review Details</label>
                <textarea
                  id="review-comment"
                  required
                  rows={2}
                  placeholder="Tell us about the hygiene, packaging, flavor, and delivery partner."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-red-400"
                />
              </div>
              <button
                id="submit-review-btn"
                type="submit"
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-bold text-xs rounded-lg shadow-xs cursor-pointer transition-all active:scale-95"
              >
                Publish Review
              </button>
            </form>
          </div>

          {/* List of reviews */}
          <div className="space-y-4">
            {localReviews.map((rev) => (
              <div key={rev.id} className="border border-gray-100 p-4 rounded-xl space-y-1 hover:shadow-2xs transition-all">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-gray-800">{rev.author}</span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, stIdx) => (
                        <Star
                          key={stIdx}
                          size={11}
                          className={stIdx < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">{rev.date}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 font-light leading-relaxed whitespace-pre-wrap pt-1">{rev.comment}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 pt-2 border-t border-gray-50 mt-2">
                  <ThumbsUp size={11} className="text-gray-400" /> Helpful (12)
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/**************** TAB 3: ABOUT VIEW *****************/}
      {activeTab === 'about' && (
        <div className="space-y-6">
          <div className="border border-gray-100 p-5 rounded-2xl space-y-4">
            <h4 className="font-extrabold text-gray-900 border-l-4 border-red-500 pl-3 text-base">Restaurant Operational Info</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2.5">
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">Address:</span> <span className="text-gray-800">{restaurant.address}</span></p>
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">Opening Hours:</span> <span className="text-gray-800">11:00 AM - 11:30 PM (Mon - Sun)</span></p>
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">FSSAI License:</span> <span className="text-gray-800 font-mono">#10226048102371</span></p>
              </div>
              <div className="space-y-2.5">
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">Contact Number:</span> <span className="text-gray-800 font-mono">+1 (555) 732-2374</span></p>
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">Hygiene Score:</span> <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">Excellent (5/5)</span></p>
                <p className="flex items-center gap-2"><span className="font-semibold text-gray-500">Kitchen Hygiene:</span> <span className="text-gray-800">CCTV Supervised, 100% Gloves Wear</span></p>
              </div>
            </div>
          </div>

          <div className="border border-gray-100 p-5 rounded-2xl flex items-start gap-4">
            <Info size={24} className="text-red-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-bold text-gray-900 text-sm">Note on Safety Precautions</h5>
              <p className="text-xs text-gray-600 leading-relaxed">To ensure high hygiene standards, all delivery partners undergo temperature screenings at checkout stalls. Standard masks, deep blue thermal delivery cases and sanitization are fully monitored by the kitchen team.</p>
            </div>
          </div>
        </div>
      )}

      {/**************** CUSTOMIZATION SHADED MODAL OVERLAY *****************/}
      {customizingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-up border border-gray-100">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div>
                <h4 className="font-bold text-gray-900 text-base">Customize: {customizingItem.name}</h4>
                <span className="text-xs text-gray-500">₹{customizingItem.price.toFixed(2)}</span>
              </div>
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                className="text-gray-400 hover:text-gray-600 text-xs p-1 hover:bg-gray-100 rounded-md"
              >
                Cancel
              </button>
            </div>

            {/* Custom options */}
            <div className="p-4 space-y-5 max-h-[60vh] overflow-y-auto">
              {customizingItem.addons?.map((addon, adIdx) => (
                <div key={adIdx} className="space-y-2">
                  <h5 className="text-xs font-bold text-gray-700 uppercase tracking-widest block border-b border-gray-50 pb-1">
                    {addon.title}
                  </h5>
                  <div className="space-y-1.5">
                    {addon.choices.map((choice, chIdx) => {
                      const isSelected = selectedAddons[addon.title]?.name === choice.name;
                      return (
                        <div
                          key={chIdx}
                          onClick={() => {
                            setSelectedAddons({
                              ...selectedAddons,
                              [addon.title]: choice,
                            });
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                            isSelected
                              ? 'border-red-400 bg-red-50/50 text-red-800'
                              : 'border-gray-100 hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <span className="font-medium">{choice.name}</span>
                          <div className="flex items-center gap-2 font-mono">
                            {choice.price > 0 && <span className="text-gray-500">+₹{choice.price.toFixed(2)}</span>}
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-red-500 bg-red-500 text-white' : 'border-gray-300'
                            }`}>
                              {isSelected && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Total calculation & Add */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 block font-semibold uppercase">Total Price</span>
                <span className="text-lg font-black text-red-500">
                  ₹{(
                    customizingItem.price +
                    (Object.values(selectedAddons) as { name: string; price: number }[]).reduce((sum, ad) => sum + ad.price, 0)
                  ).toFixed(2)}
                </span>
              </div>
              <button
                id="confirm-customization-btn"
                type="button"
                onClick={handleConfirmCustomization}
                className="px-6 py-2 bg-red-500 hover:bg-red-650 text-white font-bold text-xs rounded-xl flex items-center gap-1 shadow-sm transition-all active:scale-95"
              >
                <ShoppingCart size={14} /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
