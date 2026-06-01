import React, { useState } from 'react';
import { Apple, ShieldCheck, Heart, AlertTriangle, Check, RefreshCcw, Zap, HelpCircle, Activity, ExternalLink } from 'lucide-react';

interface HealthProfileProps {
  onDietPreferencesChange: (diets: string[]) => void;
  selectedDiets: string[];
}

export default function HealthProfile({ onDietPreferencesChange, selectedDiets }: HealthProfileProps) {
  const [syncedApi, setSyncedApi] = useState<string | null>(null);
  const [syncingLoading, setSyncingLoading] = useState(false);
  const [dailyCals, setDailyCals] = useState(1850);
  
  const dietTemplates = [
    { id: 'Keto', label: '🥩 Ketogenic Diet', desc: 'Flags high carbs (>15g). Ranks high-protein chicken stacks, meats, and avocados higher.', color: 'border-amber-400 text-amber-900 bg-amber-50/50' },
    { id: 'Vegan', label: '🌱 Plant-Based Vegan', desc: 'Checks lists for any meat, dairy, or egg components. Excludes mutton, chicken and butter.', color: 'border-emerald-400 text-emerald-900 bg-emerald-50/50' },
    { id: 'Gluten-Free', label: '🌾 Certified Gluten-Free', desc: 'Restricts classic wheat. Flags tandoori naan, regular pizzas and standard flour bases.', color: 'border-blue-400 text-blue-900 bg-blue-50/50' },
    { id: 'Diabetic-friendly', label: '🩸 Diabetic-Friendly', desc: 'Prioritizes low glycemic loads, sugar-free syrups and fiber-dense salads.', color: 'border-purple-400 text-purple-900 bg-purple-50/50' },
    { id: 'Nut-free', label: '🥜 Allergen Nut-Free', desc: 'Strictly alerts of any peanut butter, walnuts, sesame-peanuts, or cashew gravies.', color: 'border-rose-400 text-rose-900 bg-rose-50/50' }
  ];

  const handleToggleDiet = (id: string) => {
    const isChecked = selectedDiets.includes(id);
    let updated: string[];
    if (isChecked) {
      updated = selectedDiets.filter(item => item !== id);
    } else {
      updated = [...selectedDiets, id];
    }
    onDietPreferencesChange(updated);
  };

  const handleConnectFitnessApi = (apiName: string) => {
    setSyncingLoading(true);
    setSyncedApi(null);
    setTimeout(() => {
      setSyncingLoading(false);
      setSyncedApi(apiName);
      alert(`BiteSync has successfully initialized OAuth handshake & synced with your mobile ${apiName} health account! Daily stats will auto-update upon delivery purchase.`);
    }, 1500);
  };

  return (
    <div id="health-profiler-section" className="max-w-5xl mx-auto space-y-6 py-4 animate-fade-in">
      
      {/* Intro section */}
      <div className="bg-gradient-to-r from-emerald-500 through-teal-550 to-green-550 p-6 rounded-3xl text-white shadow-xs">
        <span className="text-[10px] bg-white/20 text-white font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider w-max block mb-2">
          Hyper-Personalization & Fitness
        </span>
        <h2 className="text-3xl font-black tracking-tight leading-none text-white">
          AI Diet & <span className="text-amber-200">Allergy Profiler.</span>
        </h2>
        <p className="text-xs text-white/90 font-light mt-1.5 leading-relaxed max-w-xl">
          Set your permanent medical or dietary guidelines. Once active, BiteSync automatically filters menu items, tags allergens live with warning blocks, and auto-syncs macros directly to Apple Health or MyFitnessPal!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* LEFT COMPONENT: Allergy & Diet Setup */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-3xs space-y-5">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-black text-gray-950 tracking-tight">Active Dietary Profiles</h3>
              <p className="text-[10px] text-gray-400">Settings persist throughout your session and auto-rank menus.</p>
            </div>
            <span className="bg-emerald-50 text-emerald-700 font-extrabold text-[10px] py-1 px-2.5 rounded-lg border border-emerald-100 flex items-center gap-1">
              <ShieldCheck size={12} /> Live Filters Enabled
            </span>
          </div>

          <div className="space-y-3">
            {dietTemplates.map((item) => {
              const active = selectedDiets.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => handleToggleDiet(item.id)}
                  className={`border p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3.5 hover:shadow-2xs ${
                    active ? 'border-emerald-500 bg-emerald-50/50 shadow-3xs' : 'border-gray-100 bg-slate-55 bg-slate-50/20'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    active ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                  }`}>
                    {active && <Check size={13} strokeWidth={3} />}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-gray-950">{item.label}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal font-medium">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COMPONENT: Macro Sync & Fitness Connection Dashboard */}
        <div className="space-y-6">
          
          {/* Fitness sync setup */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-3xs space-y-5">
            <div>
              <h3 className="text-sm font-black text-gray-950 tracking-tight">Macro Tracking Sync API</h3>
              <p className="text-[10px] text-gray-400">Connect to sync nutritional summaries of meals ordered on BiteSync.</p>
            </div>

            {/* Connecting button states */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: 'Apple Health', color: 'hover:border-rose-300 hover:bg-rose-50/10 text-rose-600', icon: '🍎' },
                { name: 'MyFitnessPal', color: 'hover:border-blue-300 hover:bg-star-50/10 text-blue-600', icon: '🏃' },
                { name: 'Fitbit App', color: 'hover:border-teal-300 hover:bg-teal-50/10 text-teal-600', icon: '⌚' }
              ].map((api) => (
                <button
                  key={api.name}
                  onClick={() => handleConnectFitnessApi(api.name)}
                  disabled={syncingLoading}
                  className={`border border-gray-150 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-bold leading-none cursor-pointer ${
                    syncedApi === api.name ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-extrabold pointer-events-none' : api.color
                  }`}
                >
                  <span className="text-xl">{syncedApi === api.name ? '✅' : api.icon}</span>
                  <span className="text-[10px]">{syncedApi === api.name ? 'Linked' : api.name}</span>
                </button>
              ))}
            </div>

            {syncingLoading && (
              <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-2 py-3 bg-slate-50 rounded-xl">
                <RefreshCcw size={14} className="animate-spin text-red-500" />
                <span>Authorizing OAuth scope security tokens...</span>
              </div>
            )}

            {syncedApi && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-bold rounded-xl flex items-center gap-2">
                <Activity size={14} className="animate-pulse" />
                <span>Connected securely to {syncedApi}. We will log calories and macro parameters on checkout!</span>
              </div>
            )}
          </div>

          {/* Daily Tracker Rings / Stats summary */}
          <div className="bg-slate-950 text-stone-150 rounded-3xl p-6 shadow-md space-y-4">
            <h4 className="text-xs font-bold tracking-widest uppercase text-stone-400">Your Daily Fuel Log</h4>
            
            <div className="flex items-center gap-6">
              
              {/* Circular placeholder chart */}
              <div className="w-24 h-24 rounded-full border-8 border-slate-800 border-r-emerald-500 border-t-emerald-500 flex items-center justify-center relative shrink-0">
                <div className="text-center">
                  <span className="text-stone-450 text-[8px] uppercase font-bold block leading-none">Synced</span>
                  <span className="text-base font-black text-white font-mono">1,130</span>
                  <span className="text-stone-400 text-[8px] block">/ {dailyCals}</span>
                </div>
              </div>

              {/* Stats detail list */}
              <div className="flex-1 space-y-2.5 text-xs text-stone-300 font-medium">
                <div>
                  <div className="flex justify-between font-bold text-[10px]">
                    <span className="text-emerald-400">🥩 Protein target achieved</span>
                    <span>72g / 120g</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-[10px]">
                    <span className="text-amber-400">🥖 Carbs limit restriction</span>
                    <span>95g / 180g</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: '52%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-[10px]">
                    <span className="text-rose-450 text-rose-400">🥑 Healthy Fat goals</span>
                    <span>45g / 75g</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-rose-400 h-full rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-[10px] text-stone-450 font-bold">
              <span>Updated of today, {new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
              <a href="#" className="flex items-center gap-0.5 text-emerald-400 hover:underline">
                Manage medical goals <ExternalLink size={9} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
