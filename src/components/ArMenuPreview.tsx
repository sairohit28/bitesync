import React, { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw, Sparkles, Sliders, ShieldCheck, ShoppingCart, HelpCircle, Eye, EyeOff } from 'lucide-react';
import { Restaurant, MenuItem } from '../types';
import { MOCK_RESTAURANTS } from '../mockData';

interface ArMenuPreviewProps {
  onAddDirectToCart: (restaurant: Restaurant, item: MenuItem) => void;
  initialItem?: MenuItem | null;
}

export default function ArMenuPreview({ onAddDirectToCart, initialItem }: ArMenuPreviewProps) {
  const [selectedRest, setSelectedRest] = useState<Restaurant>(MOCK_RESTAURANTS[1]); // Romana
  const [selectedItem, setSelectedItem] = useState<MenuItem>(MOCK_RESTAURANTS[1].menu[0]); // Margherita
  const [scale, setScale] = useState(100);
  const [rotation, setRotation] = useState(0);
  
  // Camera feed states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  // Preset backdrop fallbacks for visual sandbox reference
  const [backdropPreset, setBackdropPreset] = useState<'table' | 'wood' | 'marble'>('table');

  const backdrops = {
    table: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    wood: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600',
    marble: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600'
  };

  useEffect(() => {
    // If an initial item has been passed, focus it
    if (initialItem) {
      setSelectedItem(initialItem);
      const parentRest = MOCK_RESTAURANTS.find(r => r.menu.some(m => m.id === initialItem.id));
      if (parentRest) setSelectedRest(parentRest);
    }
  }, [initialItem]);

  // Handle active web camera toggles
  const handleToggleCamera = async () => {
    if (isCameraActive) {
      // Turn off
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      setStream(null);
      setIsCameraActive(false);
    } else {
      // Activating camera stream
      setCameraError(null);
      try {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: 640, height: 480 }
        });
        setStream(userStream);
        if (videoRef.current) {
          videoRef.current.srcObject = userStream;
        }
        setIsCameraActive(true);
      } catch (err: any) {
        console.error('Camera stream issue:', err);
        setCameraError('Permission or device support missing. Using luxury simulated digital backdrops below!');
        setIsCameraActive(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      // Clean locks on unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const handleDishChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const foundItem = selectedRest.menu.find(m => m.id === e.target.value);
    if (foundItem) {
      setSelectedItem(foundItem);
    }
  };

  return (
    <div id="ar-menu-module" className="max-w-5xl mx-auto py-4 space-y-6 animate-fade-in">
      
      {/* Description header */}
      <div className="bg-gradient-to-r from-red-500 through-rose-600 to-amber-500 text-white p-6 rounded-3xl shadow-sm">
        <span className="text-[10px] bg-white/20 text-white font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider w-max block mb-2">
          AR Spatial Web Component
        </span>
        <h2 className="text-3xl font-black tracking-tight leading-none text-white">Spatial AR Menu Previews</h2>
        <p className="text-xs text-white/95 font-light mt-1.5 leading-relaxed max-w-xl">
          Check real-scale food portions live on your own physical dining tabletop! Calibrate the model portion slider (from 50% to 150%) to verify size parameters before placing the order.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT: Config Panel selector */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-3xs space-y-6">
          <h3 className="text-sm font-black text-gray-950 tracking-tight">AR Simulator Controls</h3>
          
          {/* Target Selector */}
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[9px] text-gray-400 font-extrabold uppercase block uppercase">1. Pick Restaurant</label>
              <select
                value={selectedRest.id}
                onChange={(e) => {
                  const rest = MOCK_RESTAURANTS.find(r => r.id === e.target.value);
                  if (rest) {
                    setSelectedRest(rest);
                    setSelectedItem(rest.menu[0]);
                  }
                }}
                className="w-full bg-slate-50 border border-gray-200 p-2.5 rounded-xl font-bold text-xs text-gray-800 outline-none"
              >
                {MOCK_RESTAURANTS.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] text-gray-400 font-extrabold uppercase block uppercase">2. Select Star Dish</label>
              <select
                value={selectedItem.id}
                onChange={handleDishChange}
                className="w-full bg-slate-50 border border-gray-200 p-2.5 rounded-xl font-bold text-xs text-gray-800 outline-none"
              >
                {selectedRest.menu.map(m => (
                  <option key={m.id} value={m.id}>{m.name} (${m.price})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Scale Sliders */}
          <div className="space-y-4 pt-2 border-t border-gray-100">
            <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-wide flex items-center gap-1.5">
              <Sliders size={12} /> Portion Dimension Calibration
            </span>

            {/* Sizing scale slider */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[11px] font-bold">
                <span className="text-gray-500">Dish Sizing Scale</span>
                <span className="text-gray-900 font-mono text-[10px]">{scale}% portion size</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-red-500 cursor-ew-resize py-2"
              />
              <span className="text-[8px] text-slate-400 block leading-tight">Scale dynamically from mini tasting sized plates (50%) to double-portion family platters (150%).</span>
            </div>

            {/* Rotation slider */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[11px] font-bold">
                <span className="text-gray-500">Z-Axis Table Angle</span>
                <span className="text-gray-900 font-mono text-[10px]">{rotation}° Rotation</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-slate-700 cursor-ew-resize py-1"
              />
            </div>
          </div>

          {/* Quick add details */}
          <div className="pt-4 border-t border-gray-100 space-y-4">
            <div className="bg-slate-50 p-3 rounded-xl space-y-1 text-xs">
              <p className="font-extrabold text-gray-900 truncate">{selectedItem.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">₹{selectedItem.price.toFixed(2)} Base Servings</p>
            </div>

            <button
              onClick={() => {
                onAddDirectToCart(selectedRest, selectedItem);
                alert(`Added ${selectedItem.name} directly from AR mode into your cart!`);
              }}
              className="w-full py-3 bg-red-500 hover:bg-red-600 active:scale-95 text-white font-extrabold rounded-xl text-xs tracking-wide flex items-center justify-center gap-2 shadow-xs transition-transform"
            >
              <ShoppingCart size={14} />
              <span>Add From Preview</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Active Immersive Viewport panel */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">AR Interactive Viewport</h3>
            
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleToggleCamera}
                className={`py-1.5 px-3 rounded-xl font-bold text-[10px] transition flex items-center gap-1 cursor-pointer ${
                  isCameraActive ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isCameraActive ? <EyeOff size={11} /> : <Camera size={11} />}
                <span>{isCameraActive ? 'Simulated Backdrops' : 'Enable Real Table Camera'}</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-900 rounded-3xl aspect-video relative overflow-hidden flex items-center justify-center shadow-md">
            
            {/* Real WebCam Layer */}
            {isCameraActive && (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]"
              />
            )}

            {/* Preset Backdrop Layer (Active if WebCam off) */}
            {!isCameraActive && (
              <img
                src={backdrops[backdropPreset]}
                className="absolute inset-0 w-full h-full object-cover opacity-70 filter blur-[0.5px] transition"
                alt=""
              />
            )}

            {/* Simulated target box grid overlay */}
            <div className="absolute inset-0 border border-white/10 flex items-center justify-center pointer-events-none">
              <span className="absolute text-[8px] font-mono text-white/40 top-3 left-3">PORTION CALIBRATOR ACTIVE</span>
              <span className="absolute text-[8px] font-mono text-white/40 top-3 right-3">AR SYNC MODE: ACTIVE</span>
              <div className="w-1/2 h-1/2 border border-dashed border-red-500/25 rounded-xl flex items-center justify-center">
                <div className="w-8 h-8 border border-red-500/30 rounded-full animate-ping" />
              </div>
            </div>

            {/* THE FOOD PREVIEW ITEM! floating layer */}
            <div
              className="absolute z-20 transition-transform duration-100 hover:cursor-grab active:cursor-grabbing transform"
              style={{
                transform: `rotate(${rotation}deg) scale(${scale / 100})`,
                filter: 'drop-shadow(0 20px 13px rgba(0, 0, 0, 0.45)) drop-shadow(0 8px 5px rgba(0, 0, 0, 0.3))'
              }}
            >
              <div className="relative">
                <img
                  src={selectedItem.image}
                  className="w-48 h-48 sm:w-64 sm:h-64 object-cover rounded-full border-4 border-amber-100/10 p-0.5"
                  referrerPolicy="no-referrer"
                  alt={selectedItem.name}
                />
                
                {/* Simulated shadow casting beneath the dish */}
                <div className="absolute -bottom-2 inset-x-8 h-5 bg-black/60 filter blur-md rounded-full -z-10" />
              </div>
            </div>

            {/* Preset selectors overlay (Visible only if real camera is static) */}
            {!isCameraActive && (
              <div className="absolute bottom-3 left-3 z-30 flex gap-1.5 p-1 bg-black/40 rounded-xl backdrop-blur-xs">
                {(Object.keys(backdrops) as Array<keyof typeof backdrops>).map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setBackdropPreset(preset)}
                    className={`py-1 px-2.5 rounded-lg text-[9px] font-black uppercase transition ${
                      backdropPreset === preset ? 'bg-amber-500 text-white' : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            )}
          </div>

          {cameraError && (
            <div className="p-3 bg-amber-50 border border-amber-150 rounded-2xl text-amber-900 text-[10px] font-semibold flex items-center gap-1.5">
              <span>⚠️ {cameraError}</span>
            </div>
          )}

          <div className="bg-white border border-gray-150 p-4 rounded-2xl flex items-start justify-between gap-4 text-xs font-semibold text-gray-500">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase block tracking-wider">How AR Portioning Works</span>
              <p className="text-[10px] leading-relaxed text-gray-500 font-medium">
                Our advanced camera overlays photorealistic scale dimensions of selected menu plates. Using the percentage slider, compare sizes directly with surrounding plates or napkins on your table to avoid over-ordering!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
