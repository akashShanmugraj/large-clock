'use client';

import { useState, useEffect } from 'react';
import { Maximize, Minimize, Settings, Clock as ClockIcon, Check } from 'lucide-react';
import TimeZoneSelector from '../components/TimeZoneSelector';

type Theme = 'default' | 'yellow' | 'blue' | 'pink' | 'dark';

export default function Home() {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedTimeZone, setSelectedTimeZone] = useState<string>('');
  
  // Settings
  const [showSeconds, setShowSeconds] = useState(true);
  const [use24HourFormat, setUse24HourFormat] = useState(false);
  const [theme, setTheme] = useState<Theme>('default');
  
  // Initialize timezone to local on client side
  useEffect(() => {
    setSelectedTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
  }, []);

  if (!time || !selectedTimeZone) {
      return <div className="min-h-screen bg-white" />;
  }

  const formatTime = (date: Date) => {
      return date.toLocaleTimeString([], { 
          hour: '2-digit', 
          minute: '2-digit', 
          second: showSeconds ? '2-digit' : undefined,
          hour12: !use24HourFormat, 
          timeZone: selectedTimeZone 
      });
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Controls Container */}
      <div className={`absolute top-4 right-4 flex gap-4 z-50 transition-opacity duration-300 ${isFullScreen && !showSettings ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
        <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-3 bg-[var(--background)] text-[var(--foreground)] border-4 border-[var(--primary)] shadow-neo hover:translate-y-1 hover:shadow-neo-sm transition-all cursor-pointer"
            aria-label="Settings"
        >
            <Settings className="w-6 h-6" />
        </button>
        <button 
            onClick={toggleFullScreen}
            className="p-3 bg-[var(--background)] text-[var(--foreground)] border-4 border-[var(--primary)] shadow-neo hover:translate-y-1 hover:shadow-neo-sm transition-all cursor-pointer"
            aria-label="Toggle Fullscreen"
        >
            {isFullScreen ? <Minimize className="w-6 h-6" /> : <Maximize className="w-6 h-6" />}
        </button>
      </div>

      {/* Clock Display */}
      <div className="flex flex-col items-center justify-center w-full h-full select-none text-center">
         <div className="relative">
            <h1 className="text-[18vw] leading-none font-bold tabular-nums tracking-tighter text-[var(--foreground)] drop-shadow-sm">
                {formatTime(time)}
            </h1>
         </div>
         
         <div className="flex flex-col items-center gap-2 mt-8">
             <div className="text-[3vw] font-bold bg-[var(--foreground)] text-[var(--background)] px-6 py-2 border-4 border-[var(--primary)] shadow-[4px_4px_0px_0px_var(--primary)]">
                 {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', timeZone: selectedTimeZone })}
             </div>
             <div className="text-xl font-mono font-bold opacity-75 mt-2 text-[var(--foreground)]">
                 {selectedTimeZone.replace(/_/g, ' ')}
             </div>
         </div>
      </div>
      
      {/* Settings Modal */}
      {showSettings && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-40 backdrop-blur-sm p-4">
              <div className="bg-white text-black border-4 border-black shadow-neo p-6 w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-6 shrink-0">
                      <h2 className="text-3xl font-bold flex items-center gap-2">
                          <ClockIcon className="w-8 h-8" />
                          Settings
                      </h2>
                      <button 
                        onClick={() => setShowSettings(false)}
                        className="text-2xl font-bold hover:text-gray-500"
                      >
                          ✕
                      </button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                      
                      {/* Theme Selection */}
                      <section>
                          <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2 border-black inline-block">Theme</h3>
                          <div className="flex gap-3 flex-wrap">
                              {(['default', 'yellow', 'blue', 'pink', 'dark'] as Theme[]).map((t) => (
                                  <button
                                      key={t}
                                      onClick={() => setTheme(t)}
                                      className={`w-12 h-12 border-4 border-black transition-transform hover:-translate-y-1 ${theme === t ? 'ring-2 ring-offset-2 ring-black' : ''}`}
                                      style={{ 
                                          backgroundColor: t === 'default' ? '#ffffff' : 
                                                         t === 'yellow' ? '#FFDE00' :
                                                         t === 'blue' ? '#3B82F6' :
                                                         t === 'pink' ? '#FF90E8' : '#1a1a1a'
                                      }}
                                      title={t.charAt(0).toUpperCase() + t.slice(1)}
                                  >
                                      {theme === t && <Check className={`w-6 h-6 mx-auto ${t === 'dark' ? 'text-white' : 'text-black'}`} />}
                                  </button>
                              ))}
                          </div>
                      </section>

                      {/* Display Options */}
                      <section>
                          <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2 border-black inline-block">Display</h3>
                          <div className="flex flex-col gap-3">
                              <label className="flex items-center gap-3 cursor-pointer group">
                                  <div className={`w-8 h-8 border-4 border-black flex items-center justify-center transition-colors ${showSeconds ? 'bg-black' : 'bg-white'}`}>
                                      {showSeconds && <Check className="text-white w-5 h-5" />}
                                  </div>
                                  <input 
                                    type="checkbox" 
                                    className="hidden" 
                                    checked={showSeconds} 
                                    onChange={(e) => setShowSeconds(e.target.checked)} 
                                  />
                                  <span className="font-bold text-lg group-hover:underline">Show Seconds</span>
                              </label>

                              <label className="flex items-center gap-3 cursor-pointer group">
                                  <div className={`w-8 h-8 border-4 border-black flex items-center justify-center transition-colors ${use24HourFormat ? 'bg-black' : 'bg-white'}`}>
                                      {use24HourFormat && <Check className="text-white w-5 h-5" />}
                                  </div>
                                  <input 
                                    type="checkbox" 
                                    className="hidden" 
                                    checked={use24HourFormat} 
                                    onChange={(e) => setUse24HourFormat(e.target.checked)} 
                                  />
                                  <span className="font-bold text-lg group-hover:underline">24-Hour Format</span>
                              </label>
                          </div>
                      </section>

                      {/* Time Zone Selection */}
                      <section className="flex flex-col h-64">
                          <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2 border-black inline-block">Time Zone</h3>
                          <div className="flex-1 border-4 border-black overflow-hidden">
                              <TimeZoneSelector 
                                selectedTimeZone={selectedTimeZone} 
                                onTimeZoneChange={setSelectedTimeZone} 
                              />
                          </div>
                      </section>
                  </div>

                  <div className="pt-6 mt-auto shrink-0">
                    <button 
                        className="w-full py-3 bg-black text-white font-bold text-lg border-4 border-black hover:bg-white hover:text-black transition-colors shadow-neo-sm active:translate-y-0.5 active:shadow-none"
                        onClick={() => setShowSettings(false)}
                    >
                        Close Settings
                    </button>
                  </div>
              </div>
          </div>
      )}
    </main>
  );
}
