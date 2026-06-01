import React, { useState, useEffect } from 'react';
import { Users, Share2, Copy, Check, DollarSign, Plus, ArrowRight, UserPlus, Flame, HelpCircle, Utensils, MessageSquare, AlertCircle } from 'lucide-react';
import { Restaurant, MenuItem, CartItem } from '../types';
import { MOCK_RESTAURANTS } from '../mockData';

interface FoodieFleetsProps {
  onAddGroupItemsToCart: (restaurant: Restaurant, items: CartItem[]) => void;
  activeRestaurant: Restaurant | null;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  savedFittedProfile?: string | null;
}

interface FleetMember {
  id: string;
  name: string;
  avatar: string;
  items: CartItem[];
  color: string;
}

export default function FoodieFleets({
  onAddGroupItemsToCart,
  activeRestaurant,
  onSelectRestaurant
}: FoodieFleetsProps) {
  const [fleetId, setFleetId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [splitMethod, setSplitMethod] = useState<'individual' | 'equal' | 'host'>('individual');
  const [selectedRest, setSelectedRest] = useState<Restaurant>(MOCK_RESTAURANTS[0]);
  
  // Fleet members state
  const [members, setMembers] = useState<FleetMember[]>([]);
  const [logs, setLogs] = useState<string[]>([]);

  // Initialize fleet helper
  const handleCreateFleet = () => {
    const randomId = 'FLEET-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    setFleetId(randomId);
    
    // Set up default fleet members starting with Host
    const initialMembers: FleetMember[] = [
      {
        id: 'member-host',
        name: 'You (Fleet Host)',
        avatar: '👑',
        items: [],
        color: 'border-red-500 bg-red-50 text-red-700'
      }
    ];
    setMembers(initialMembers);
    setLogs(['Fleet session initialized by Host. Invite code created!']);
  };

  const handleCopyLink = () => {
    const mockLink = `${window.location.origin}/?fleet=${fleetId}`;
    navigator.clipboard.writeText(mockLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    setLogs((prev) => [...prev, 'Invite link copied to clipboard by host! Invite sendout.']);
  };

  // Simulate friend joining list
  const handleSimulateFriendJoin = () => {
    const friendNames = ['Sarah Patel', 'Rohan Mehta', 'Devon Harris', 'Zoe Chen', 'Saurabh'];
    const avatars = ['🥗', '🍕', '🌶️', '🥑', '🍗'];
    const colors = [
      'border-purple-500 bg-purple-50 text-purple-700',
      'border-amber-500 bg-amber-50 text-amber-700',
      'border-blue-500 bg-blue-50 text-blue-700',
      'border-emerald-500 bg-emerald-50 text-emerald-700',
      'border-orange-500 bg-orange-50 text-orange-700'
    ];

    // Filter out friends already in fleet
    const currentNames = members.map(m => m.name);
    const availableFriends = friendNames.filter(name => !currentNames.includes(name));

    if (availableFriends.length === 0) {
      alert('All simulated friends have already joined your Foodie Fleet!');
      return;
    }

    const index = Math.floor(Math.random() * availableFriends.length);
    const name = availableFriends[index];
    const avatar = avatars[index % avatars.length];
    const color = colors[index % colors.length];

    const newMember: FleetMember = {
      id: `m-${Math.random().toString(36).substring(2, 6)}`,
      name,
      avatar,
      items: [],
      color
    };

    setMembers((prev) => [...prev, newMember]);
    setLogs((prev) => [...prev, `👥 ${name} joined the Foodie Fleet! Ready for dynamic sync.`]);
  };

  // Simulate friend adding a food item dynamically
  const handleSimulateFriendSelection = () => {
    // Pick a random member who is not the host, or pick host as fallbacks
    const activeFriends = members.filter(m => m.id !== 'member-host');
    if (activeFriends.length === 0) {
      alert('Please invite some friends to your fleet first by clicking "Simulate Friend Join"!');
      return;
    }

    const randomFriend = activeFriends[Math.floor(Math.random() * activeFriends.length)];
    // Choose item from selected restaurant menu
    const menu = selectedRest.menu;
    if (menu.length === 0) return;
    
    const randomItem = menu[Math.floor(Math.random() * menu.length)];
    
    // Add to member's items list
    setMembers((prev) => {
      return prev.map((m) => {
        if (m.id === randomFriend.id) {
          const itemKey = `${randomItem.id}-default`;
          const existing = m.items.find(itm => itm.id === itemKey);
          let newItems = [];
          if (existing) {
            newItems = m.items.map(itm => itm.id === itemKey ? { ...itm, quantity: itm.quantity + 1 } : itm);
          } else {
            newItems = [
              ...m.items,
              {
                id: itemKey,
                menuItem: randomItem,
                quantity: 1,
                selectedAddons: {}
              }
            ];
          }
          return { ...m, items: newItems };
        }
        return m;
      });
    });

    setLogs((prev) => [
      ...prev,
      `🍔 ${randomFriend.name} added ${randomItem.name} (₹${randomItem.price.toFixed(2)}) to their list.`
    ]);
  };

  // Add Host custom item
  const handleHostAddItem = (item: MenuItem) => {
    setMembers((prev) => {
      return prev.map((m) => {
        if (m.id === 'member-host') {
          const itemKey = `${item.id}-default`;
          const existing = m.items.find(itm => itm.id === itemKey);
          let newItems = [];
          if (existing) {
            newItems = m.items.map(itm => itm.id === itemKey ? { ...itm, quantity: itm.quantity + 1 } : itm);
          } else {
            newItems = [
              ...m.items,
              {
                id: itemKey,
                menuItem: item,
                quantity: 1,
                selectedAddons: {}
              }
            ];
          }
          return { ...m, items: newItems };
        }
        return m;
      });
    });
    setLogs((prev) => [...prev, `👑 You added ${item.name} (₹${item.price.toFixed(2)}) to your list.`]);
  };

  // Adjust item quantity
  const handleUpdateItemQty = (memberId: string, itemId: string, change: number) => {
    setMembers((prev) => {
      return prev.map((m) => {
        if (m.id === memberId) {
          const updated = m.items.map((itm) => {
            if (itm.id === itemId) return { ...itm, quantity: Math.max(0, itm.quantity + change) };
            return itm;
          }).filter(itm => itm.quantity > 0);
          return { ...m, items: updated };
        }
        return m;
      });
    });
  };

  // Total calculation
  const calculateTotalBill = () => {
    return members.reduce((sum, memb) => {
      return sum + memb.items.reduce((total, itm) => total + (itm.menuItem.price * itm.quantity), 0);
    }, 0);
  };

  const grandTotal = calculateTotalBill();
  const deliveryCostForFleet = grandTotal > 0 ? 3.99 : 0;
  const taxesCgst = grandTotal * 0.08;
  const grandPayable = grandTotal + deliveryCostForFleet + taxesCgst;

  // Sync back to standard cart basket
  const handleProceedToCartPayment = () => {
    if (grandTotal === 0) {
      alert('Your group cart is currently empty. Add or simulate some tasty items first!');
      return;
    }

    // Flatten all items from members list to send to primary checkout Cart
    const flattenedCart: CartItem[] = [];
    members.forEach((m) => {
      m.items.forEach((item) => {
        const itemKey = `${item.menuItem.id}-fleet-${m.id}`;
        flattenedCart.push({
          ...item,
          id: itemKey,
          // Append the friend's name as a checkout custom note!
          notes: `Group item for ${m.name}`
        });
      });
    });

    onAddGroupItemsToCart(selectedRest, flattenedCart);
  };

  return (
    <div id="foodie-fleets-module" className="max-w-5xl mx-auto py-4 space-y-6 animate-fade-in">
      
      {/* Dynamic Intro */}
      <div className="bg-gradient-to-r from-red-500 through-rose-600 to-orange-500 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="bg-white/20 text-white font-extrabold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full">
            Foodie Fleets (Group Ordering 2.0)
          </span>
          <h2 className="text-3xl font-black tracking-tight leading-none text-white">
            Order as a pack. <span className="text-amber-200">Split automatically.</span>
          </h2>
          <p className="text-xs text-white/90 leading-relaxed font-light">
            Skip pass-the-phone hassles. Start a Foodie Fleet session, invite friends, see cravings land live, and get our smart system to compute exactly who pays what in real-time!
          </p>
        </div>
        <div className="absolute right-6 bottom-0 top-0 w-1/3 opacity-20 pointer-events-none hidden sm:block">
          <Users size={160} className="float-right mt-1" />
        </div>
      </div>

      {/* Main setup container */}
      {!fleetId ? (
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xs text-center space-y-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
            <Users size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-black text-gray-900 tracking-tight">Initiate Foodie Fleet Journey</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Select your group's target restaurant below, then activate a live invitation code to start adding items as a team!
            </p>
          </div>

          {/* Restaurant Selector */}
          <div className="max-w-md mx-auto space-y-2">
            <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block text-left">
              1. Choose Group Kitchen Outlet
            </label>
            <select
              value={selectedRest.id}
              onChange={(e) => {
                const found = MOCK_RESTAURANTS.find(r => r.id === e.target.value);
                if (found) setSelectedRest(found);
              }}
              className="w-full bg-slate-50 border border-gray-200 focus:border-red-400 focus:bg-white px-4 py-3 text-xs font-bold text-gray-800 rounded-xl outline-none"
            >
              {MOCK_RESTAURANTS.map((rest) => (
                <option key={rest.id} value={rest.id}>{rest.name} ({rest.cuisines[0]} • ⭐{rest.rating})</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleCreateFleet}
            className="px-6 py-3.5 bg-red-500 hover:bg-red-600 active:scale-95 text-white rounded-xl text-xs font-bold shadow-md transition"
          >
            🚀 Open Active Share Fleet
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT: Fleet Status & Members */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Invite Banner */}
            <div className="bg-white border border-red-100/50 p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-3xs">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">Active Fleet Link</span>
                <div className="flex items-center gap-1.5 bg-slate-50 border border-gray-200 rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold text-gray-700">
                  <span>{fleetId}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  {copied ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                  <span>{copied ? 'Copied URL!' : 'Share Link'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSimulateFriendJoin}
                  className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <UserPlus size={13} />
                  <span>Join Friend (Sim)</span>
                </button>
              </div>
            </div>

            {/* Menu options to add as Host */}
            <div className="bg-white border border-gray-100 p-5 rounded-3xl shadow-3xs space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase block">Add items to Fleet</span>
                  <h4 className="text-sm font-extrabold text-gray-900 tracking-tight">Active Menu from {selectedRest.name}</h4>
                </div>
                <span className="text-xs bg-red-550 bg-red-50 text-red-600 font-extrabold px-2 py-0.5 rounded-full">
                  🍔 Team Target
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {selectedRest.menu.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2.5 border border-gray-50 bg-slate-50/40 rounded-xl hover:border-gray-200 transition-colors">
                    <div className="flex-1 min-w-0 pr-1">
                      <p className="text-xs font-bold text-gray-950 truncate">{item.name}</p>
                      <span className="text-[10px] text-slate-500 font-mono block">₹{item.price.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleHostAddItem(item)}
                      className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black rounded-lg transition"
                    >
                      + Your Cart
                    </button>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSimulateFriendSelection}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg flex items-center gap-1 active:scale-95 transition"
                >
                  🎲 Simulate Random Friend Selection
                </button>
              </div>
            </div>

            {/* Members detailed split break down */}
            <div className="space-y-4">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">Team Plates List</h3>
              
              {members.map((member) => {
                const memberSum = member.items.reduce((s, itm) => s + (itm.menuItem.price * itm.quantity), 0);
                return (
                  <div key={member.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-3xs space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{member.avatar}</span>
                        <div>
                          <h4 className="font-extrabold text-sm text-gray-950">{member.name}</h4>
                          <span className="text-[10px] text-gray-400">
                            {member.id === 'member-host' ? 'Host Admin' : 'Active Fleet Member'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold text-slate-400">Plate value</span>
                        <p className="text-sm font-black text-gray-900 font-mono">₹{memberSum.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Member Items */}
                    {member.items.length === 0 ? (
                      <p className="text-[11px] text-gray-400 font-medium italic py-2 pl-2">No food items added to this plate yet...</p>
                    ) : (
                      <div className="space-y-3">
                        {member.items.map((itm) => (
                          <div key={itm.id} className="flex justify-between items-center bg-gray-50/50 p-2 rounded-xl border border-gray-100/50">
                            <span className="text-xs text-gray-800 font-bold block">{itm.menuItem.name} <span className="text-[10px] font-mono text-slate-400">x{itm.quantity}</span></span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-900 font-bold font-mono">₹{(itm.menuItem.price * itm.quantity).toFixed(2)}</span>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleUpdateItemQty(member.id, itm.id, -1)}
                                  className="w-5 h-5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded flex items-center justify-center text-xs font-black"
                                >
                                  -
                                </button>
                                <button
                                  onClick={() => handleUpdateItemQty(member.id, itm.id, 1)}
                                  className="w-5 h-5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded flex items-center justify-center text-xs font-black"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Live Feed & Autocalculated Bill Split */}
          <div className="space-y-6">
            
            {/* Live Feed Terminal Logs */}
            <div className="bg-slate-900 text-stone-200 rounded-3xl p-5 border border-slate-800 shadow-lg space-y-3 flex flex-col h-56">
              <span className="text-[10px] text-red-400 font-extrabold uppercase tracking-wider block border-b border-white/5 pb-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> Real-Time Fleet Feed logs
              </span>
              <div className="flex-1 overflow-y-auto font-mono text-[10px] leading-relaxed space-y-2.5 h-32 pr-1">
                {logs.slice().reverse().map((lg, idx) => (
                  <p key={idx} className="text-stone-300">
                    <span className="text-stone-500">[{new Date().toLocaleTimeString()}]</span> {lg}
                  </p>
                ))}
              </div>
            </div>

            {/* Bill Split Engine Card */}
            <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-gray-900 tracking-tight">Active Split Bill-Box</h3>
              
              {/* Method choice inputs */}
              <div className="grid grid-cols-3 gap-1 bg-slate-50 border border-gray-200 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSplitMethod('individual')}
                  className={`py-2 text-[10px] font-black rounded-lg transition-all ${splitMethod === 'individual' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Pay Own
                </button>
                <button
                  type="button"
                  onClick={() => setSplitMethod('equal')}
                  className={`py-2 text-[10px] font-black rounded-lg transition-all ${splitMethod === 'equal' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Equal Split
                </button>
                <button
                  type="button"
                  onClick={() => setSplitMethod('host')}
                  className={`py-2 text-[10px] font-black rounded-lg transition-all ${splitMethod === 'host' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Host Pays All
                </button>
              </div>

              {/* Split Calculations List */}
              <div className="space-y-3 pt-2">
                <div className="space-y-1.5 text-xs text-slate-600 border-b border-gray-100 pb-3">
                  <div className="flex justify-between font-mono">
                    <span>Base Cravings</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span>Team Delivery Fee</span>
                    <span>₹{deliveryCostForFleet.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span>Gov Taxes Standard</span>
                    <span>₹{taxesCgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-black text-gray-900 font-mono text-sm pt-1">
                    <span>Grand Total</span>
                    <span className="text-red-500">₹{grandPayable.toFixed(2)}</span>
                  </div>
                </div>

                {/* Individual Split List Output */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Split Distribution</label>
                  
                  {members.map((member) => {
                    const memberSum = member.items.reduce((s, itm) => s + (itm.menuItem.price * itm.quantity), 0);
                    let displaySplitPrice = 0;

                    if (splitMethod === 'equal') {
                      displaySplitPrice = grandPayable / Math.max(1, members.length);
                    } else if (splitMethod === 'individual') {
                      // Pro-rate tax and delivery fee
                      const memberRatio = grandTotal > 0 ? (memberSum / grandTotal) : 0;
                      displaySplitPrice = memberSum + (deliveryCostForFleet * memberRatio) + (taxesCgst * memberRatio);
                    } else {
                      // Host pays all
                      displaySplitPrice = member.id === 'member-host' ? grandPayable : 0;
                    }

                    return (
                      <div key={member.id} className="flex justify-between items-center text-xs font-bold py-1 px-1">
                        <span className="text-gray-700 flex items-center gap-1">
                          <span>{member.avatar}</span>
                          <span>{member.name}</span>
                        </span>
                        <span className="font-mono text-gray-950">₹{displaySplitPrice.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action checkout button */}
              <button
                type="button"
                onClick={handleProceedToCartPayment}
                className="w-full py-3.5 bg-red-500 hover:bg-red-600 active:scale-95 text-white font-extrabold text-xs tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>🛒 Proceed with Group Checkout</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
