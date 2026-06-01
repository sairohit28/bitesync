import React, { useState, useEffect, useRef } from 'react';
import { ChefHat, ShoppingBag, Truck, Gift, CheckCircle, Phone, ArrowLeft, RotateCcw, Zap, Sparkles } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  order: Order;
  onClose: () => void;
}

export default function OrderTracker({ order, onClose }: OrderTrackerProps) {
  const [status, setStatus] = useState<OrderStatus>('placed');
  const [eta, setEta] = useState(order.eta);
  const [percentMoved, setPercentMoved] = useState(0); // 0 to 100 for out_for_delivery transit
  const [simSpeed, setSimSpeed] = useState<number>(1); // simulation speed coefficient
  
  const simIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // SVG Map Coordinates
  const mapPoints = [
    { x: 60, y: 190, name: 'Restaurant' }, // Start
    { x: 140, y: 170, name: 'Crossroad A' },
    { x: 200, y: 120, name: 'Main Boulevard' },
    { x: 290, y: 140, name: 'Garden Crossing' },
    { x: 340, y: 60, name: 'Your Villa' }, // Destination
  ];

  // Helper: calculate linear interpolation along multi-point route
  const getCoordinatesAtPercent = (pct: number) => {
    const segments = mapPoints.length - 1;
    const segmentWeight = 100 / segments;
    
    const segmentIndex = Math.floor(pct / segmentWeight);
    if (segmentIndex >= segments) {
      return mapPoints[mapPoints.length - 1];
    }
    
    const startPoint = mapPoints[segmentIndex];
    const endPoint = mapPoints[segmentIndex + 1];
    
    // Percent completed inside this specific segment
    const segmentPct = (pct - segmentIndex * segmentWeight) / segmentWeight;
    
    const x = startPoint.x + (endPoint.x - startPoint.x) * segmentPct;
    const y = startPoint.y + (endPoint.y - startPoint.y) * segmentPct;
    
    return { x, y };
  };

  const riderPos = getCoordinatesAtPercent(percentMoved);

  // Track simulated status timeline
  useEffect(() => {
    let tickCount = 0;
    
    const runSimulation = () => {
      simIntervalRef.current = setInterval(() => {
        tickCount += 1;

        // Transitions logic
        if (tickCount < 5) {
          setStatus('placed');
        } else if (tickCount < 12) {
          setStatus('confirmed');
        } else if (tickCount < 25) {
          setStatus('cooking');
        } else if (tickCount < 55) {
          setStatus('out_for_delivery');
          // Incrementally move the courier along route
          const startTick = 25;
          const endTick = 55;
          const transitProgress = ((tickCount - startTick) / (endTick - startTick)) * 100;
          setPercentMoved(Math.min(100, Math.max(0, transitProgress)));
        } else {
          setStatus('delivered');
          setPercentMoved(100);
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
        }

        // Drastically decrease ETA countdown of delivery for action sense
        setEta((prev) => {
          if (prev <= 2) return 2;
          return prev - 1;
        });

      }, (1000 / simSpeed));
    };

    runSimulation();

    return () => {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    };
  }, [simSpeed]);

  // Clean transition mapping
  const STATUS_STAGES = [
    { key: 'placed', label: 'Order Confirmed', icon: ShoppingBag, color: 'text-red-500 bg-red-50' },
    { key: 'confirmed', label: 'Accepted by Kitchen', icon: ChefHat, color: 'text-orange-500 bg-orange-50' },
    { key: 'cooking', label: 'Gourmet Chef Cookin\'', icon: Sparkles, color: 'text-yellow-500 bg-yellow-50' },
    { key: 'out_for_delivery', label: 'Rider Out on Road', icon: Truck, color: 'text-indigo-600 bg-indigo-50' },
    { key: 'delivered', label: 'Meal Arrived & Served', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
  ];

  const currentStageIndex = STATUS_STAGES.findIndex((st) => st.key === status);

  return (
    <div id="active-order-tracker-screen" className="max-w-4xl mx-auto px-4 py-6 bg-slate-50 min-h-[90vh] rounded-3xl overflow-hidden shadow-xs border border-gray-100 flex flex-col md:flex-row gap-6 animate-fade-in relative">
      
      {/* Simulation Controls - floating banner */}
      <div className="absolute top-4 right-4 bg-white/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gray-200/50 flex items-center gap-3 z-10 shadow-xs">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
          <Zap size={11} className="text-yellow-500 fill-yellow-500 animate-pulse" /> Speed: {simSpeed}x
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setSimSpeed(1)}
            className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer ${simSpeed === 1 ? 'bg-red-500 text-white' : 'bg-gray-100 text-slate-700'}`}
          >
            Normal
          </button>
          <button
            onClick={() => setSimSpeed(4)}
            className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer ${simSpeed === 4 ? 'bg-red-500 text-white' : 'bg-gray-100 text-slate-700'}`}
          >
            Fast
          </button>
          <button
            onClick={() => setSimSpeed(12)}
            className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer ${simSpeed === 12 ? 'bg-red-500 text-white' : 'bg-gray-100 text-slate-700'}`}
          >
            Express Instantly
          </button>
        </div>
      </div>

      {/* LEFT: Tracker Timeline progress info */}
      <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block font-mono mb-1">
              Active Order Summary
            </span>
            <h3 id="tracking-title" className="text-2xl font-black text-gray-950 tracking-tight">
              Tracking your Feast 🍕
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Order ID: <span className="font-mono font-bold text-gray-700">#{order.id.slice(0, 10).toUpperCase()}</span> • {order.paymentMethod}
            </p>
          </div>

          {/* ETA Card */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-5 rounded-2xl shadow-xs relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-xs text-red-100 uppercase font-black tracking-widest block mb-0.5">Estimated Arrival</span>
                <span className="text-3xl font-black font-mono tracking-tighter">
                  {status === 'delivered' ? 'ARRIVED!' : `${Math.max(2, eta)} mins`}
                </span>
              </div>
              <Truck size={36} className="text-red-100/35 animate-bounce" />
            </div>
          </div>

          {/* Visual Timeline Stepper */}
          <div className="space-y-6 relative pt-2">
            {/* Thread Line connecting steps */}
            <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gray-100 z-0" />
            
            {STATUS_STAGES.map((stage, idx) => {
              const IconComp = stage.icon;
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              
              return (
                <div key={idx} className="flex gap-4 items-start relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                    isPast
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-red-500 border-red-500 text-white shadow-md animate-pulse'
                      : 'bg-white border-gray-200 text-gray-300'
                  }`}>
                    <IconComp size={16} />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className={`text-sm font-extrabold tracking-tight ${
                      isCurrent ? 'text-gray-950' : 'text-gray-500'
                    }`}>
                      {stage.label}
                    </h4>
                    {isCurrent && (
                      <p className="text-[11px] text-red-500 font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
                        Active Step Status
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Home option action buttons */}
        <div className="pt-6 border-t border-gray-100 mt-6 flex flex-col gap-2">
          {status === 'delivered' ? (
            <button
              id="back-to-explore-delivered"
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all tracking-wider text-center"
            >
              🎉 Order Delivered Safely! Return Home
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl shadow-2xs transition-all tracking-wider text-center"
            >
              Order in Progress - Browse More
            </button>
          )}
        </div>
      </div>

      {/* RIGHT: High-fidelity Vector map representation of movement route */}
      <div className="flex-1 bg-white rounded-2xl p-4 border border-gray-100 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block font-mono mb-2">Live Delivery Route Tracker</span>
          <div className="bg-slate-100 rounded-xl overflow-hidden border border-gray-100 relative h-72 sm:h-80 w-full flex items-center justify-center shadow-2xs">
            {/* SVG Canvas Map */}
            <svg viewBox="0 0 400 250" className="w-full h-full p-2 bg-slate-50">
              
              {/* Grid background lines */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(224,231,255,0.4)" strokeWidth="1"/>
                </pattern>
                <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.15" />
                </filter>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Decorative Neighborhood features (ponds, parks) */}
              <circle cx="110" cy="80" r="25" fill="#e2f5e7" stroke="#c0ebd4" strokeWidth="1" opacity="0.8" />
              <text x="110" y="83" fill="#3b7a57" fontSize="8" fontWeight="bold" textAnchor="middle">Centennial Park</text>

              <rect x="250" y="160" width="60" height="40" rx="6" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1" opacity="0.8" />
              <text x="280" y="183" fill="#0369a1" fontSize="8" fontWeight="bold" textAnchor="middle">Blue Lake</text>

              {/* Road network tracks underneath */}
              <polyline
                points={mapPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.8"
              />
              <polyline
                points={mapPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Route line highlights (delivery path trail) */}
              {percentMoved > 0 && (
                <path
                  d={`M ${mapPoints[0].x} ${mapPoints[0].y} ` + mapPoints.slice(1).map((p) => `L ${p.x} ${p.y}`).join(' ')}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="400"
                  strokeDashoffset={400 - (percentMoved * 4)}
                />
              )}

              {/* ROUTE PIN 1: Restaurant (Start) */}
              <circle cx={mapPoints[0].x} cy={mapPoints[0].y} r="12" fill="#ffe4e6" stroke="#f43f5e" strokeWidth="2" filter="url(#shadow)" />
              <circle cx={mapPoints[0].x} cy={mapPoints[0].y} r="4" fill="#e11d48" />
              <text x={mapPoints[0].x} y={mapPoints[0].y + 24} fill="#e11d48" fontSize="8" fontWeight="black" textAnchor="middle">Restaurant</text>

              {/* ROUTE PIN 2: User Home (Destination) */}
              <circle cx={mapPoints[mapPoints.length - 1].x} cy={mapPoints[mapPoints.length - 1].y} r="12" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" filter="url(#shadow)" />
              <circle cx={mapPoints[mapPoints.length - 1].x} cy={mapPoints[mapPoints.length - 1].y} r="4" fill="#16a34a" />
              <text x={mapPoints[mapPoints.length - 1].x} y={mapPoints[mapPoints.length - 1].y - 18} fill="#16a34a" fontSize="8" fontWeight="black" textAnchor="middle">Your House</text>

              {/* COURIER RIDER BIKE ICON MOVING */}
              {(status === 'out_for_delivery' || status === 'delivered') && (
                <g transform={`translate(${riderPos.x}, ${riderPos.y})`} filter="url(#shadow)">
                  <circle cx="0" cy="0" r="10" fill="#4f46e5" className="animate-ping" opacity="0.30" />
                  <circle cx="0" cy="0" r="9" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
                  {/* Miniature representation of scooter/bike */}
                  <circle cx="-3" cy="3" r="2" fill="#ffffff" />
                  <circle cx="3" cy="3" r="2" fill="#ffffff" />
                  <line x1="-3" y1="3" x2="3" y2="3" stroke="#ffffff" strokeWidth="1" />
                  <rect x="-3" y="-3" width="6" height="4" rx="1" fill="#4f46e5" />
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Courier Info Card */}
        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-700 uppercase shrink-0 border border-red-200">
              AK
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">Ajay Kumar</p>
              <span className="text-[10px] bg-amber-50 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                ⭐ 4.9 Valet Partner
              </span>
            </div>
          </div>
          <a
            href="tel:+15557322374"
            className="flex items-center justify-center p-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            <Phone size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
