
import React, { useState, useEffect, useCallback } from 'react';
import { WhatsAppIcon, ShopeeIcon, LoadingSpinner, ExternalLinkIcon } from './components/Icons';
import { getEnhancedGreeting } from './services/geminiService';

const WA_NUMBER = "6285269154834";
const WA_TEXT_BASE = "Halo, saya mau order";
const SHOPEE_URL = "https://s.shopee.co.id/7VAwZsoh1k";

const App: React.FC = () => {
  const [countdown, setCountdown] = useState(3);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [enhancedText, setEnhancedText] = useState(WA_TEXT_BASE);
  const [step, setStep] = useState<'INITIAL' | 'WHATSAPP' | 'SHOPEE'>('INITIAL');

  // Load AI enhanced greeting
  useEffect(() => {
    const fetchGreeting = async () => {
      try {
        const text = await getEnhancedGreeting(WA_TEXT_BASE);
        setEnhancedText(text);
      } catch (error) {
        console.error("AI Greeting failed", error);
      }
    };
    fetchGreeting();
  }, []);

  const handleManualRedirect = useCallback((type: 'WA' | 'SHOPEE') => {
    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(enhancedText)}`;
    if (type === 'WA') {
      window.open(waLink, '_blank');
    } else {
      window.location.href = SHOPEE_URL;
    }
  }, [enhancedText]);

  useEffect(() => {
    let timer: any;
    
    const runSequence = async () => {
      // Step 1: Small delay to let user see the UI
      await new Promise(r => setTimeout(r, 1000));
      
      // Step 2: Open WhatsApp (Many browsers block popups, so we provide fallback buttons)
      const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(enhancedText)}`;
      setStep('WHATSAPP');
      
      // Attempt redirect to WhatsApp in a new tab to keep this script running
      window.open(waLink, '_blank');

      // Step 3: Countdown for Shopee
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setStep('SHOPEE');
            window.location.href = SHOPEE_URL;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    };

    runSequence();

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [enhancedText]);

  return (
    <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-orange-50 overflow-hidden transform transition-all duration-500 hover:scale-[1.01]">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 h-24 flex items-center justify-center">
        <div className="bg-white p-3 rounded-2xl shadow-lg transform -rotate-3">
          <ShopeeIcon className="w-8 h-8 text-orange-600" />
        </div>
      </div>

      <div className="px-8 pt-12 pb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {step === 'SHOPEE' ? 'Redirecting to Shop...' : 'Connecting you...'}
        </h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Kami sedang menghubungkan Anda ke layanan pelanggan WhatsApp dan toko Shopee kami secara otomatis.
        </p>

        {/* Status Indicators */}
        <div className="space-y-4 mb-10">
          <div className={`flex items-center p-4 rounded-2xl transition-all border ${step === 'WHATSAPP' ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100'}`}>
            <div className={`p-2 rounded-xl mr-4 ${step === 'WHATSAPP' ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <p className={`font-semibold text-sm ${step === 'WHATSAPP' ? 'text-green-700' : 'text-gray-400'}`}>WhatsApp Service</p>
              <p className="text-xs text-gray-500">{step === 'WHATSAPP' ? 'Opened in new tab' : 'Initializing...'}</p>
            </div>
            {step === 'WHATSAPP' && <div className="text-green-500 animate-pulse text-xs font-bold">ACTIVE</div>}
          </div>

          <div className={`flex items-center p-4 rounded-2xl transition-all border ${step === 'SHOPEE' ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-100'}`}>
            <div className={`p-2 rounded-xl mr-4 ${step === 'SHOPEE' ? 'bg-orange-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
              <ShopeeIcon className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <p className={`font-semibold text-sm ${step === 'SHOPEE' ? 'text-orange-700' : 'text-gray-400'}`}>Official Shopee Store</p>
              <p className="text-xs text-gray-500">Redirecting in {countdown}s...</p>
            </div>
            <div className="w-8 h-8 relative">
              <LoadingSpinner className="w-full h-full text-orange-500 opacity-20" />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-orange-600">
                {countdown}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-8">
          <div className="bg-orange-500 h-full animate-progress rounded-full"></div>
        </div>

        {/* Fallback Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => handleManualRedirect('WA')}
            className="flex items-center justify-center space-x-2 py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium text-xs transition-colors shadow-lg shadow-green-100"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Open WhatsApp</span>
          </button>
          <button 
            onClick={() => handleManualRedirect('SHOPEE')}
            className="flex items-center justify-center space-x-2 py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-medium text-xs transition-colors shadow-lg shadow-orange-100"
          >
            <ShopeeIcon className="w-4 h-4" />
            <span>Shop Now</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-50 py-4 px-8 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
        <span>Official Redirect Gate</span>
        <div className="flex items-center space-x-1">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
          <span>System Online</span>
        </div>
      </div>
    </div>
  );
};

export default App;
