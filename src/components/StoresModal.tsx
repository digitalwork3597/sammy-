import React, { useState } from 'react';
import { X, MapPin, Phone, Clock, Search, Navigation } from 'lucide-react';

interface StoresModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TURADO_STORES = [
  {
    city: 'Mumbai',
    name: 'TURADO Flagship Boutique - Palladium Mall',
    address: 'High Street Phoenix, Lower Parel, Mumbai, Maharashtra 400013',
    phone: '+91 (022) 8842 1999',
    hours: '10:30 AM - 9:30 PM (Daily)',
    type: 'Boutique & After-Sales Concierge',
  },
  {
    city: 'New Delhi',
    name: 'TURADO Salon - DLF Emporio',
    address: 'DLF Emporio, Vasant Kunj, New Delhi, Delhi 110070',
    phone: '+91 (011) 4920 8810',
    hours: '11:00 AM - 9:00 PM (Daily)',
    type: 'Exclusive Flagship Store',
  },
  {
    city: 'Bangalore',
    name: 'TURADO Boutique - UB City',
    address: 'UB City Mall, Vittal Mallya Road, Bengaluru, Karnataka 560001',
    phone: '+91 (080) 6722 5500',
    hours: '10:30 AM - 9:00 PM (Daily)',
    type: 'Haute Horlogerie Salon',
  },
  {
    city: 'Hyderabad',
    name: 'TURADO Salon - Jubilee Hills',
    address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 (040) 2355 4488',
    hours: '11:00 AM - 9:00 PM (Daily)',
    type: 'Private VIP Lounge & Boutique',
  },
  {
    city: 'Dubai',
    name: 'TURADO International - The Dubai Mall',
    address: 'Grand Atrium, Fashion Avenue, The Dubai Mall, UAE',
    phone: '+971 4 330 8920',
    hours: '10:00 AM - 11:00 PM (Daily)',
    type: 'Global Experience Boutique',
  }
];

export const StoresModal: React.FC<StoresModalProps> = ({ isOpen, onClose }) => {
  const [citySearch, setCitySearch] = useState('');

  if (!isOpen) return null;

  const filteredStores = TURADO_STORES.filter(
    (s) =>
      s.city.toLowerCase().includes(citySearch.toLowerCase()) ||
      s.name.toLowerCase().includes(citySearch.toLowerCase()) ||
      s.address.toLowerCase().includes(citySearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-[#161616] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-white">
        
        {/* Header */}
        <div className="p-6 bg-[#111111] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30">
              <MapPin className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-serif font-bold text-white">TURADO Boutique Locator</h3>
              <p className="text-xs text-neutral-400">Discover authorized salons & service lounges worldwide</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-[#1C1C1C] border-b border-white/10">
          <div className="relative">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by city name, shopping mall, or location..."
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black/50 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Stores List */}
        <div className="p-6 overflow-y-auto space-y-4 text-left divide-y divide-white/5">
          {filteredStores.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">
              No boutique locations found for "{citySearch}".
            </div>
          ) : (
            filteredStores.map((store, i) => (
              <div key={i} className="pt-4 first:pt-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                      {store.city}
                    </span>
                    <span className="text-xs text-neutral-400 font-medium">{store.type}</span>
                  </div>
                  <h4 className="font-serif font-bold text-base text-white">{store.name}</h4>
                  <p className="text-xs text-neutral-300 font-light">{store.address}</p>
                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-neutral-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#D4AF37]" />
                      {store.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#D4AF37]" />
                      {store.hours}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Directions for ${store.name} dispatched to your device navigation.`)}
                  className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold text-xs transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
