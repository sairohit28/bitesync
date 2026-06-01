import React, { useState } from 'react';
import { ShoppingCart, X, Trash2, Plus, Minus, Tag, Check, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';
import { CartItem, Restaurant, Order } from '../types';
import { MOCK_COUPONS } from '../mockData';

interface CartDrawerProps {
  cart: CartItem[];
  restaurant: Restaurant | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onPlaceOrder: (promoCode: string, discountVal: number) => void;
}

export default function CartDrawer({
  cart,
  restaurant,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<{ code: string; discountType: string; value: number; maxDiscount: number; minPurchase: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [address, setAddress] = useState('Flat 404, Building 10, Silicon Apartments, Delhi NCR');

  if (!isOpen) return null;

  // Calculate Subtotal (base price + addon price for each multiplied by quantity)
  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => {
      const addonsPrice = item.selectedAddons
        ? (Object.values(item.selectedAddons) as { name: string; price: number }[]).reduce((total, ad) => total + ad.price, 0)
        : 0;
      return sum + (item.menuItem.price + addonsPrice) * item.quantity;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const deliveryFee = subtotal > 0 ? (activeCoupon?.code === 'FREEDEL' ? 0 : 3.99) : 0;
  const tax = subtotal * 0.08; // 8% standard tax

  // Calculate discount based on active promo code
  let discount = 0;
  if (activeCoupon && subtotal >= activeCoupon.minPurchase) {
    if (activeCoupon.discountType === 'percentage') {
      const calculatedDiscount = (subtotal * activeCoupon.value) / 100;
      discount = Math.min(calculatedDiscount, activeCoupon.maxDiscount);
    } else if (activeCoupon.discountType === 'fixed') {
      discount = Math.min(activeCoupon.value, subtotal);
    }
  }

  const netTotal = Math.max(0, subtotal + deliveryFee + tax - discount);

  const handleApplyPromo = (code: string) => {
    const codeUpper = code.trim().toUpperCase();
    const found = MOCK_COUPONS.find((c) => c.code === codeUpper);

    if (!found) {
      setCouponError('Invalid promo code. Try ZOMATO50 or FREEDEL!');
      setCouponSuccess('');
      setActiveCoupon(null);
      return;
    }

    if (found.code === 'TANDOOR50' && restaurant?.id !== 'rest-1') {
      setCouponError('This coupon is exclusively for Tandoor Palace!');
      setCouponSuccess('');
      setActiveCoupon(null);
      return;
    }

    if (found.code === 'SAVEPZZA' && restaurant?.id !== 'rest-2') {
      setCouponError('This coupon is exclusively for Pizzeria Romana!');
      setCouponSuccess('');
      setActiveCoupon(null);
      return;
    }

    if (subtotal < found.minPurchase) {
      setCouponError(`Minimum purchase of ₹${found.minPurchase} is required!`);
      setCouponSuccess('');
      setActiveCoupon(null);
      return;
    }

    setCouponError('');
    setActiveCoupon(found);
    setCouponSuccess(`Promo "${found.code}" applied successfully! Save ₹${found.code === 'FREEDEL' ? '99' : 'up to ₹' + found.maxDiscount}`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onPlaceOrder(activeCoupon?.code || '', discount);
  };

  return (
    <div id="cart-drawer-overlay" className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      {/* Click outside target */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Drawer */}
      <div id="cart-drawer" className="relative w-full sm:w-[460px] bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-in">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-red-500 shrink-0" size={20} />
            <h3 className="font-extrabold text-gray-900 text-sm tracking-tight">Your Cart Basket</h3>
            <span className="text-xs bg-red-50 text-red-500 font-bold px-2 py-0.5 rounded-full font-mono">
              {cart.reduce((s, itm) => s + itm.quantity, 0)} items
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 px-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-all rounded-md text-xs"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {restaurant && cart.length > 0 && (
            <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-2 mb-2 border border-dotted border-gray-200">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest block">Ordering From:</span>
              <span className="text-xs font-extrabold text-red-500 block line-clamp-1">{restaurant.name}</span>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-16 h-16 bg-slate-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <ShoppingCart size={24} />
              </div>
              <h4 className="font-bold text-gray-700 text-sm">Your basket is currently empty!</h4>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">Explore menus from Delhi to Mumbai and find the perfect bite, then customize details here.</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 text-xs font-bold text-red-500 hover:underline cursor-pointer"
              >
                Browse Restaurants
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const itemAddonsPrice = item.selectedAddons
                  ? Object.values(item.selectedAddons).reduce((total, ad) => total + ad.price, 0)
                  : 0;
                const singleTotal = item.menuItem.price + itemAddonsPrice;

                return (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 p-3 border border-gray-50 hover:border-gray-100 hover:bg-slate-50/20 rounded-xl transition-all"
                  >
                    {/* veg indic & item name */}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-3.5 h-3.5 border-1.5 flex items-center justify-center p-0.5 rounded-sm ${item.menuItem.isVeg ? 'border-emerald-600' : 'border-red-600'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.menuItem.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                        </span>
                        <h5 className="font-bold text-gray-900 text-sm line-clamp-1">{item.menuItem.name}</h5>
                      </div>

                      {/* Addon lists */}
                      {item.selectedAddons && Object.keys(item.selectedAddons).length > 0 && (
                        <div className="text-[10px] text-gray-500 font-medium pl-5 space-y-0.5">
                          {Object.entries(item.selectedAddons).map(([addonTitle, choice], adIdx) => (
                            <p key={adIdx}>
                              <span className="text-gray-400 font-light">{addonTitle}:</span> {choice.name} {choice.price > 0 ? `(+₹${choice.price.toFixed(2)})` : ''}
                            </p>
                          ))}
                        </div>
                      )}
                      
                      <span className="text-xs text-gray-800 block pl-5 font-mono">₹{singleTotal.toFixed(2)} each</span>
                    </div>

                    {/* Quantity Selector + Total price */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="flex items-center gap-2 border border-gray-200 rounded-lg p-1 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-0.5 text-gray-500 hover:text-red-500 transition-all rounded-sm"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold text-gray-900 w-4 text-center font-mono">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-0.5 text-gray-500 hover:text-red-500 transition-all rounded-sm"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-gray-900 font-mono">₹{(singleTotal * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Delivery & Promo sections if cart populated */}
          {cart.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-gray-100">
              {/* Delivery Address */}
              <div>
                <label className="text-[11px] text-gray-400 font-bold uppercase block mb-1">Delivering To</label>
                <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 flex flex-col gap-1">
                  <input
                    id="delivery-address-input"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="text-xs text-gray-800 bg-transparent border-0 focus:outline-none focus:ring-0 font-medium font-sans"
                    placeholder="Enter delivery address"
                  />
                  <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Dynamic Home Location</span>
                </div>
              </div>

              {/* Delivery Notes */}
              <div>
                <label className="text-[11px] text-gray-400 font-bold uppercase block mb-1">Valet Delivery Instructions</label>
                <textarea
                  value={deliveryInstructions}
                  rows={2}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="e.g. Leave at door, avoid calling, ring bell..."
                  className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 focus:bg-white rounded-lg focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400"
                />
              </div>

              {/* Promo Code panel */}
              <div className="border border-gray-100 p-3.5 rounded-2xl bg-slate-50/50 space-y-2.5">
                <span className="text-[11px] text-gray-500 font-extrabold uppercase tracking-widest block flex items-center gap-1">
                  <Tag size={13} className="text-red-500" /> Apply Promo Coupons
                </span>
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="e.g. ZOMATO50"
                    className="flex-1 bg-white border border-gray-200 text-xs px-3 py-2 rounded-lg uppercase tracking-wider focus:outline-none font-bold"
                  />
                  <button
                    id="apply-coupon-btn"
                    type="button"
                    onClick={() => handleApplyPromo(promoCode)}
                    className="px-4 bg-red-500 text-white rounded-lg text-xs font-semibold hover:bg-red-600 transition"
                  >
                    Apply
                  </button>
                </div>
                
                {couponError && (
                  <p className="text-[11px] text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle size={12} /> {couponError}
                  </p>
                )}
                {couponSuccess && (
                  <p className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                    <Check size={12} className="stroke-2" /> {couponSuccess}
                  </p>
                )}

                {/* Available generic codes */}
                <div className="pt-2 border-t border-gray-100/50 flex flex-wrap gap-1.5">
                  <span className="text-[10px] text-gray-400 block w-full mb-0.5">Quick Coupons:</span>
                  {MOCK_COUPONS.slice(2).map((coup) => (
                    <button
                      key={coup.code}
                      type="button"
                      onClick={() => {
                        setPromoCode(coup.code);
                        handleApplyPromo(coup.code);
                      }}
                      className="px-2 py-1 bg-amber-50 border border-amber-200 hover:border-orange-300 text-amber-800 text-[9px] font-bold tracking-wider rounded uppercase cursor-pointer"
                    >
                      {coup.code} ({coup.code === 'FREEDEL' ? 'Free Delivery' : coup.value + '% OFF'})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Calculation */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 p-4 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between font-mono">
                <span>Subtotal Items</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Standard Delivery Fee</span>
                <span>{deliveryFee === 0 ? <span className="text-emerald-600 font-bold font-sans">FREE</span> : `₹${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>8% Local CGST/SGST Taxes</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold font-mono">
                  <span>Coupon Deduction</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2 flex justify-between text-sm text-gray-950 font-extrabold font-mono text-base">
                <span>To Pay Grand Total</span>
                <span className="text-red-500">₹{netTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              id="btn-checkout-place-order"
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-extrabold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 active:scale-95"
            >
              🎉 Place Secure Cash Delivery Order (₹{netTotal.toFixed(2)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
