import React from 'react';
import { Star, Clock, Truck, ShieldCheck, Heart } from 'lucide-react';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  key?: string | number;
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Image and badges */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-50">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-3 right-3 p-1.5 bg-white/70 backdrop-blur-xs hover:bg-white rounded-full text-gray-700 hover:text-red-500 transition-all shadow-xs"
        >
          <Heart size={16} />
        </button>

        {/* Offers label overlay */}
        {restaurant.isOffers && restaurant.promoText && (
          <div className="absolute bottom-3 left-3 bg-red-600/95 backdrop-blur-xs text-white px-2.5 py-1 text-[11px] font-bold rounded-lg shadow-sm flex items-center gap-1">
            <span>🎉</span> {restaurant.promoText.split('|')[0]}
          </div>
        )}

        {/* Distance Badge */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 text-[10px] font-bold rounded-md font-mono">
          {restaurant.distance} km
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-1 pb-1">
          <h4 className="font-bold text-gray-900 text-lg tracking-tight group-hover:text-red-500 transition-colors line-clamp-1">
            {restaurant.name}
          </h4>
          <div className="flex items-center gap-1 bg-green-700 text-white px-1.5 py-0.5 rounded-lg text-xs font-bold shrink-0">
            <span>{restaurant.rating}</span>
            <Star size={12} className="fill-white text-white" />
          </div>
        </div>

        {/* Cuisines list */}
        <p className="text-xs text-gray-500 font-normal line-clamp-1 mb-2">
          {restaurant.cuisines.join(', ')}
        </p>

        {/* Info row */}
        <div className="flex items-center justify-between border-t border-gray-50 pt-2.5 mt-auto text-xs text-gray-600 font-medium">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-gray-400" />
            <span>{restaurant.timeToDeliver} mins</span>
          </div>
          <div className="flex items-center gap-1 font-semibold text-gray-800">
            <span>₹{restaurant.costForTwo} for two</span>
          </div>
        </div>

        {/* Badges list */}
        <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-gray-100 flex-wrap">
          {restaurant.tags.slice(0, 2).map((t, i) => (
            <span
              key={i}
              className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded"
            >
              {t}
            </span>
          ))}
          {restaurant.rating >= 4.6 && (
            <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-0.5">
              <ShieldCheck size={10} /> Safe Delivery
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
