import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

export function InitializingScreen() {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing TugonQC...');

  useEffect(() => {
    const stages = [
      { progress: 20, text: 'Connecting to Quezon City servers...' },
      { progress: 40, text: 'Loading barangay data...' },
      { progress: 60, text: 'Preparing citizen portal...' },
      { progress: 80, text: 'Setting up notifications...' },
      { progress: 100, text: 'Almost ready...' }
    ];

    let currentStage = 0;
    const interval = setInterval(() => {
      if (currentStage < stages.length) {
        setProgress(stages[currentStage].progress);
        setLoadingText(stages[currentStage].text);
        currentStage++;
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0038A8] via-[#002a75] to-[#001f5c] flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Quezon City circles - animated */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#FCD116]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-[#CE1126]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-2xl animate-pulse delay-500" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full" 
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '50px 50px'
            }} 
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-40 right-40 animate-float">
          <div className="w-3 h-3 bg-[#FCD116] rounded-full shadow-lg" />
        </div>
        <div className="absolute bottom-40 left-40 animate-float delay-1000">
          <div className="w-4 h-4 bg-white/30 rounded-full shadow-lg" />
        </div>
        <div className="absolute top-1/3 left-1/4 animate-float delay-500">
          <div className="w-2 h-2 bg-[#CE1126] rounded-full shadow-lg" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-md mx-auto px-6">
        {/* Logo with animation */}
        <div className="mb-8 animate-slideDown">
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20">
            <Logo size="xl" variant="white" />
          </div>
        </div>

        {/* Badge */}
        <div className="mb-8 animate-slideUp delay-200">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-medium border border-white/30 shadow-lg">
            ✨ Official Quezon City Platform
          </span>
        </div>

        {/* Loading Text */}
        <h2 className="text-white text-2xl mb-4 animate-slideUp delay-300">
          Welcome to TugonQC
        </h2>
        
        <p className="text-white/80 mb-8 animate-slideUp delay-400">
          {loadingText}
        </p>

        {/* Progress Bar */}
        <div className="mb-6 animate-slideUp delay-500">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/30">
            <div 
              className="h-full bg-gradient-to-r from-[#FCD116] via-[#CE1126] to-[#FCD116] rounded-full transition-all duration-500 ease-out shadow-lg"
              style={{ width: `${progress}%` }}
            >
              <div className="w-full h-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
          </div>
          <p className="text-white/60 text-sm mt-2">{progress}%</p>
        </div>

        {/* Spinner */}
        <div className="flex justify-center animate-slideUp delay-600">
          <div className="relative">
            {/* Outer ring */}
            <div className="w-16 h-16 border-4 border-white/20 rounded-full" />
            
            {/* Spinning ring */}
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[#FCD116] border-r-[#CE1126] rounded-full animate-spin" />
            
            {/* Inner dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>

        {/* Feature Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 animate-slideUp delay-700">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/80 text-xs">Secure</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse delay-200" />
            <span className="text-white/80 text-xs">Real-time</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse delay-500" />
            <span className="text-white/80 text-xs">Responsive</span>
          </div>
        </div>

        {/* Quezon City Tagline */}
        <p className="mt-8 text-white/50 text-sm animate-slideUp delay-800">
          Powered by Quezon City Government 🏛️
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .delay-500 {
          animation-delay: 500ms;
        }
        
        .delay-1000 {
          animation-delay: 1000ms;
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
