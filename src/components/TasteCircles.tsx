import React, { useState } from 'react';
import { Sparkles, Heart, Star, CheckCircle, Plus, ChevronRight, UserCheck, Utensils, Compass } from 'lucide-react';
import { Restaurant, MenuItem } from '../types';
import { MOCK_RESTAURANTS } from '../mockData';

interface TasteCirclesProps {
  onAddDirectToCart: (restaurant: Restaurant, item: MenuItem) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

interface FoodieProfile {
  id: string;
  name: string;
  avatarId: string; // url or solid visual emoji
  roleId: string; // e.g. "Michelin Star Critic", "Vlog Street Chef", "Keto Fitness Guru"
  followers: number;
  followed: boolean;
  collections: {
    id: string;
    title: string;
    desc: string;
    image: string;
    restaurantId: string;
    itemsIds: string[]; // references items inside this restaurant
  }[];
}

export default function TasteCircles({ onAddDirectToCart, onSelectRestaurant }: TasteCirclesProps) {
  // Mock circles
  const [circles, setCircles] = useState<FoodieProfile[]>([
    {
      id: 'blogger-1',
      name: 'Chef Kabir (Mughlai King)',
      avatarId: '👨‍🍳',
      roleId: 'Executive Chef & Food Curator',
      followers: 12400,
      followed: true,
      collections: [
        {
          id: 'coll-101',
          title: 'The Ultimate Rich Gravy Tour',
          desc: 'My top personal pairings for spicy Indian gravies and aromatic clay stove naans.',
          image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&q=80&w=400',
          restaurantId: 'rest-1',
          itemsIds: ['item-101', 'item-103', 'item-104']
        }
      ]
    },
    {
      id: 'blogger-2',
      name: 'Ananya (The Dough Detective)',
      avatarId: '🍕',
      roleId: 'Artisanal Sourdough & Pizza Vlogger',
      followers: 8900,
      followed: false,
      collections: [
        {
          id: 'coll-201',
          title: 'Heirloom Neapolitan Classics',
          desc: 'Where to find 48-hour slow fermented poolish crusts and wood-fired bliss in town.',
          image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400',
          restaurantId: 'rest-2',
          itemsIds: ['item-201', 'item-203']
        }
      ]
    },
    {
      id: 'blogger-3',
      name: 'Dr. Sarah (Keto Certified)',
      avatarId: '🥑',
      roleId: 'Wellness & Low Carb Profiler',
      followers: 24100,
      followed: false,
      collections: [
        {
          id: 'coll-301',
          title: 'Guilt-Free High Fiber Brunches',
          desc: 'My patient-recommended selection of organic salads, avocados, and grain bowls.',
          image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400',
          restaurantId: 'rest-5',
          itemsIds: ['item-501', 'item-502', 'item-504']
        }
      ]
    }
  ]);

  const [activeCollection, setActiveCollection] = useState<{
    profileName: string;
    profileAvatar: string;
    title: string;
    desc: string;
    restaurant: Restaurant;
    items: MenuItem[];
  } | null>(null);

  const handleFollowToggle = (id: string, name: string) => {
    setCircles((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updatedState = !c.followed;
          return {
            ...c,
            followed: updatedState,
            followers: updatedState ? c.followers + 1 : c.followers - 1
          };
        }
        return c;
      })
    );
  };

  const handleOpenCollection = (profile: FoodieProfile, coll: typeof profile.collections[0]) => {
    const restaurant = MOCK_RESTAURANTS.find((r) => r.id === coll.restaurantId);
    if (!restaurant) return;

    const matchedItems = restaurant.menu.filter((item) => coll.itemsIds.includes(item.id));
    setActiveCollection({
      profileName: profile.name,
      profileAvatar: profile.avatarId,
      title: coll.title,
      desc: coll.desc,
      restaurant,
      items: matchedItems
    });
  };

  return (
    <div id="taste-circles-section" className="max-w-5xl mx-auto space-y-6 py-4 animate-fade-in">
      
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-red-500 through-rose-500 to-amber-500 text-white p-6 rounded-3xl shadow-md">
        <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider block w-max mb-2">
          Taste Match Circles
        </span>
        <h2 className="text-3xl font-black tracking-tight leading-none text-white">Trust humans, <span className="text-amber-200">not just 5-star bots.</span></h2>
        <p className="text-xs text-white/90 font-light max-w-xl mt-2">
          Follow verified local chefs, registered culinary nutritionists, and neighborhood food bloggers. Discover curated collections, read their personal reviews, and order their exact combinations immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT TWO COLS: Blogger directory lists */}
        <div className="md:col-span-2 space-y-5">
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">Featured Culinary Guides</h3>
          
          <div className="space-y-4">
            {circles.map((profile) => (
              <div key={profile.id} className="bg-white border border-gray-100 rounded-3xl p-5 hover:border-red-200 transition shadow-3xs space-y-4">
                
                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl bg-slate-100 p-2 rounded-full w-12 h-12 flex items-center justify-center">
                      {profile.avatarId}
                    </span>
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-950 flex items-center gap-1.5">
                        <span>{profile.name}</span>
                        <CheckCircle size={13} className="text-blue-500 fill-blue-500" />
                      </h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{profile.roleId}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleFollowToggle(profile.id, profile.name)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      profile.followed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : 'bg-red-500 hover:bg-red-600 text-white'
                    }`}
                  >
                    {profile.followed ? <UserCheck size={12} /> : <Plus size={12} />}
                    <span>{profile.followed ? 'Following' : 'Follow circle'}</span>
                  </button>
                </div>

                {/* Followers Counter */}
                <div className="flex items-center gap-4 text-[10px] text-slate-500 pl-1 font-semibold">
                  <span>👥 {profile.followers.toLocaleString()} active followers</span>
                  <span>🔥 Verified curator</span>
                </div>

                {/* Associated Collections card List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {profile.collections.map((coll) => (
                    <div
                      key={coll.id}
                      onClick={() => handleOpenCollection(profile, coll)}
                      className="border border-gray-100 bg-slate-50/50 hover:bg-red-50/10 hover:border-red-200/50 rounded-2xl overflow-hidden cursor-pointer p-3 transition flex items-start gap-3"
                    >
                      <img src={coll.image} className="w-14 h-14 object-cover rounded-xl shrink-0" alt="" />
                      <div className="min-w-0">
                        <h5 className="font-extrabold text-xs text-gray-950 truncate">{coll.title}</h5>
                        <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-snug">{coll.desc}</p>
                        <span className="text-[9px] text-red-500 font-bold block mt-1.5 flex items-center gap-0.5 uppercase tracking-wide">
                          View pairings <ChevronRight size={10} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Active Pairings View panel */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">Curator Dish Basket</h3>
          
          {activeCollection ? (
            <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4 animate-scale-up">
              <div className="space-y-1">
                <span className="text-[9px] bg-red-100 text-red-700 uppercase font-black tracking-widest px-2 py-0.5 rounded-full">
                  Blogger choice
                </span>
                <h4 className="text-base font-black text-gray-950 tracking-tight">{activeCollection.title}</h4>
                <p className="text-[11px] text-slate-500 leading-normal">{activeCollection.desc}</p>
              </div>

              {/* Verified Badge */}
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <span className="text-base">{activeCollection.profileAvatar}</span>
                <div className="text-[10px]">
                  <p className="font-extrabold text-gray-900">Curated by {activeCollection.profileName}</p>
                  <span className="text-slate-400 uppercase font-bold text-[8px] tracking-wider">Source: Taste Circles Verified Partner</span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3 pt-2">
                {activeCollection.items.map((item) => (
                  <div key={item.id} className="border border-slate-50 hover:border-slate-100 bg-slate-50/20 p-3 rounded-2xl flex flex-col gap-2 relative">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0 pr-1">
                        <div className="flex items-center gap-1">
                          <span className={`w-3 h-3 border-1.5 flex items-center justify-center p-0.5 rounded-sm ${item.isVeg ? 'border-emerald-650' : 'border-red-650'}`}>
                            <span className={`w-1 h-1 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                          </span>
                          <span className="font-extrabold text-xs text-gray-900 truncate">{item.name}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">{item.description}</p>
                      </div>
                      <span className="text-xs font-black text-gray-900 font-mono">₹{item.price.toFixed(2)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onAddDirectToCart(activeCollection.restaurant, item);
                        alert(`Successfully added ${item.name} directly from ${activeCollection.profileName}'s curated plate!`);
                      }}
                      className="w-full py-1.5 bg-red-500 hover:bg-red-600 text-white font-extrabold text-[10px] rounded-lg shadow-3xs hover:shadow-2xs active:scale-95 transition-all text-center"
                    >
                      + Quick Add to Fleet/Cart
                    </button>
                  </div>
                ))}
              </div>

              {/* Go to restaurant button */}
              <button
                type="button"
                onClick={() => onSelectRestaurant(activeCollection.restaurant)}
                className="w-full py-2.5 bg-slate-150 hover:bg-slate-200 text-slate-800 font-extrabold text-[11px] rounded-xl text-center block"
              >
                Browse Full Restaurant Menu
              </button>
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center text-gray-400 space-y-3">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-350">
                <Compass size={20} />
              </div>
              <p className="text-xs font-bold text-gray-500">No active Circle chosen</p>
              <p className="text-[10px] text-gray-400">Click on any foodie collections to view their star dishes and quick add recipes!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
