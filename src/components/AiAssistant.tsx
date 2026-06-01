import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, X, MessageSquare, Plus, Check, AlertCircle } from 'lucide-react';
import { ChatMessage, MenuItem, Restaurant } from '../types';
import { MOCK_RESTAURANTS } from '../mockData';

interface AiAssistantProps {
  currentRestaurant: Restaurant | null;
  onAddItemToCart: (restaurant: Restaurant, menuItem: MenuItem) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function AiAssistant({
  currentRestaurant,
  onAddItemToCart,
  isOpen,
  onClose,
}: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `👋 Halo! I am **SpiceFinder AI**, your personal food concierge!\n\nI can recommend dishes based on your cravings, plan high-protein or allergen-friendly meals, or find a perfect side dish to complement your order.\n\nWhat are you craving today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: textToSend,
          currentRestaurantId: currentRestaurant?.id || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: data.recommendations,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Failed to get food advice:', error);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: `😅 *Oh no! I had a minor hiccup cookin' up a response.* Please verify your server connection or try asking again in a momentary pinch!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const parseMessageText = (text: string) => {
    // We want to slice up the response text so we don't display the raw [[ADD_ITEM:...]] brackets,
    // instead rendering them as custom inline call-to-action buttons.
    const tokenRegex = /\[\[ADD_ITEM:([^:]+):([^:]+):([^:]+):([^\]]+)\]\]/g;
    
    // Split text by the tags
    const parts = text.split(tokenRegex);
    if (parts.length === 1) {
      return <p className="whitespace-pre-line leading-relaxed text-sm text-gray-700">{text}</p>;
    }

    const elements: React.ReactNode[] = [];
    let textIdx = 0;

    // The split array will contain: [text_before, restId, itemId, itemName, price, text_after, ...]
    for (let i = 0; i < parts.length; i++) {
      if (i % 5 === 0) {
        // This is regular text
        if (parts[i]) {
          elements.push(
            <span key={`txt-${i}`} className="whitespace-pre-line leading-relaxed text-gray-700">
              {parts[i]}
            </span>
          );
        }
      } else if (i % 5 === 1) {
        // Re-construct the button from tokens: parts[i]=restId, parts[i+1]=itemId, parts[i+2]=itemName, parts[i+3]=price
        const rId = parts[i];
        const mId = parts[i + 1];
        const mName = parts[i + 2];
        const mPrice = parseFloat(parts[i + 3]);

        // Find the restaurant and menu item from mock database
        const targetRestaurant = MOCK_RESTAURANTS.find((r) => r.id === rId);
        const targetItem = targetRestaurant?.menu.find((itm) => itm.id === mId);

        elements.push(
          <div key={`btn-${i}`} className="my-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-red-50 border border-red-100 p-3 rounded-xl transition-all hover:shadow-sm">
            <div className="flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-red-500 block mb-0.5">
                {targetRestaurant?.name || 'Local Bistro'}
              </span>
              <span className="text-sm font-medium text-gray-800 block">
                {mName}
              </span>
              <span className="text-xs text-gray-600">
                ₹{mPrice.toFixed(2)}
              </span>
            </div>
            {targetRestaurant && targetItem ? (
              <button
                id={`add-from-ai-${mId}`}
                type="button"
                onClick={() => onAddItemToCart(targetRestaurant, targetItem)}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-xs hover:shadow-sm transition-all whitespace-nowrap active:scale-95"
              >
                <Plus size={14} /> Add to Cart
              </button>
            ) : (
              <span className="text-xs text-gray-400 italic">Discontinued</span>
            )}
          </div>
        );
        // Advance loop past parsed params
        i += 3;
      }
    }

    return <div className="space-y-2 text-sm leading-relaxed text-gray-700">{elements}</div>;
  };

  const SUGGESTIONS = [
    { label: '🌶️ Suggest spicy best-sellers', text: 'Recommend the best spicy dishes across all restaurants.' },
    { label: '🥗 Healthy & Gluten-Free options', text: 'I need gluten-free and healthy salad suggestions from the cafe.' },
    { label: '🍕 Dinner for two under ₹1000', text: 'Can you recommend a romantic Italian dinner combo for two under ₹1000?' },
    {
      label: currentRestaurant 
        ? `🥘 Best at ${currentRestaurant.name}` 
        : '🍛 Show premium North Indian',
      text: currentRestaurant 
        ? `What are the signature dishes and combos available at ${currentRestaurant.name}?` 
        : 'Suggest premium butter chicken and biryani options.'
    }
  ];

  if (!isOpen) return null;

  return (
    <div id="ai-assistant-container" className="fixed inset-y-0 right-0 w-full sm:w-[440px] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100 animate-slide-in">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center shadow-xs">
            <Sparkles size={18} className="text-yellow-200 fill-yellow-200 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">SpiceFinder AI</h3>
            <span className="text-xs text-red-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
              Online Food Guide
            </span>
          </div>
        </div>
        <button
          id="close-ai-assistant"
          type="button"
          onClick={onClose}
          className="p-1.5 hover:bg-white/10 rounded-lg transition-all text-red-100 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl text-stone-800 shadow-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-red-500 text-white rounded-tr-none'
                  : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
              }`}
            >
              {msg.sender === 'user' ? (
                <p className="text-sm font-light whitespace-pre-wrap">{msg.text}</p>
              ) : (
                parseMessageText(msg.text)
              )}
            </div>
            <span className="text-[10px] text-gray-400 mt-1 px-1 font-mono">{msg.timestamp}</span>
          </div>
        ))}

        {isLoading && (
          <div className="flex flex-col mr-auto max-w-[85%] items-start">
            <div className="p-4 bg-white border border-gray-100 rounded-2xl rounded-tl-none text-gray-800 shadow-xs flex items-center gap-2.5">
              <div className="flex gap-1 items-center justify-center">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce" />
              </div>
              <span className="text-xs text-gray-500 tracking-wide font-medium">SpiceFinder is chopping veggies...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions Tray */}
      <div className="px-4 py-2 bg-slate-50 border-t border-gray-100 overflow-x-auto flex gap-2 scrollbar-none">
        {SUGGESTIONS.map((sug, i) => (
          <button
            key={i}
            id={`suggest-btn-${i}`}
            type="button"
            onClick={() => handleSendMessage(sug.text)}
            className="px-3 py-1.5 bg-white hover:bg-red-50 border border-gray-200 hover:border-red-200 text-gray-700 hover:text-red-500 text-xs rounded-full shadow-2xs font-medium cursor-pointer transition-all whitespace-nowrap"
          >
            {sug.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="p-3 border-t border-gray-100 flex items-center gap-2 bg-white"
      >
        <input
          id="ai-message-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Ask about cuisines, diets, or healthy ones...`}
          className="flex-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-red-400 focus:bg-white focus:outline-none text-sm transition-all"
        />
        <button
          id="send-ai-message"
          type="submit"
          disabled={!inputText.trim() || isLoading}
          className="p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-xs transition-all active:scale-95 disabled:scale-100 disabled:opacity-40 disabled:bg-gray-400"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
