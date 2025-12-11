'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

interface TimeZoneSelectorProps {
  selectedTimeZone: string;
  onTimeZoneChange: (timeZone: string) => void;
}

export default function TimeZoneSelector({ selectedTimeZone, onTimeZoneChange }: TimeZoneSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const timeZones = useMemo(() => {
    try {
      if (typeof Intl !== 'undefined' && 'supportedValuesOf' in Intl) {
        return Intl.supportedValuesOf('timeZone');
      }
      return ['UTC', 'America/New_York', 'Europe/London', 'Asia/Tokyo']; // Fallback
    } catch (e) {
      return ['UTC'];
    }
  }, []);

  const filteredTimeZones = useMemo(() => {
    return timeZones.filter(tz => 
      tz.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [timeZones, searchTerm]);

  return (
    <div className="flex flex-col h-full max-h-[60vh]">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search time zone..."
          className="w-full pl-10 pr-4 py-2 border-2 border-black focus:outline-none focus:ring-2 focus:ring-black font-bold"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="flex-1 overflow-y-auto border-2 border-black">
        {filteredTimeZones.map((tz) => (
          <button
            key={tz}
            onClick={() => onTimeZoneChange(tz)}
            className={`w-full text-left px-4 py-2 border-b border-black last:border-b-0 hover:bg-black hover:text-white transition-colors font-mono ${
              selectedTimeZone === tz ? 'bg-black text-white' : 'bg-white'
            }`}
          >
            {tz.replace(/_/g, ' ')}
          </button>
        ))}
        {filteredTimeZones.length === 0 && (
          <div className="p-4 text-center text-gray-500">No time zones found</div>
        )}
      </div>
    </div>
  );
}

