import React, { useState } from 'react';
import { SiNetflix, SiSpotify, SiGithub } from 'react-icons/si';

const ICONS: Record<string, React.ReactNode> = {
  'Netflix': <SiNetflix className="w-5 h-5 text-red-600" />,
  'Spotify': <SiSpotify className="w-5 h-5 text-green-500" />,
  'Apple TV+': <span className="font-bold text-gray-900 text-sm">A</span>,
  'Apple Music': <span className="font-bold text-gray-900 text-sm">A</span>,
  'Apple Fitness+': <span className="font-bold text-gray-900 text-sm">A</span>,
  'iCloud+': <span className="font-bold text-blue-500 text-sm">i</span>,
  'YouTube Music': <span className="font-bold text-red-500 text-sm">Y</span>,
  'YouTube Premium': <span className="font-bold text-red-500 text-sm">Y</span>,
  'Notion': <span className="font-bold text-black text-sm">N</span>,
  'Slack': <span className="font-bold text-blue-600 text-sm">S</span>,
  'GitHub': <SiGithub className="w-5 h-5 text-black" />,
  'Figma': <span className="font-bold text-black text-sm">F</span>,
  'Hulu': <span className="font-bold text-green-600 text-sm">H</span>,
  'Adobe CC': <span className="font-bold text-red-600 text-sm">A</span>,
  'Dropbox': <span className="font-bold text-blue-500 text-sm">D</span>,
  'Prime Video': <span className="font-bold text-blue-400 text-sm">P</span>,
  'Amazon Music': <span className="font-bold text-blue-400 text-sm">A</span>,
  'Amazon Prime': <span className="font-bold text-blue-400 text-sm">a</span>,
  'Disney+': <span className="font-bold text-blue-800 text-sm">D+</span>,
  'Max': <span className="font-bold text-purple-700 text-sm">M</span>,
  'Paramount+': <span className="font-bold text-blue-600 text-sm">P+</span>,
  'Peacock': <span className="font-bold text-yellow-600 text-sm">P</span>,
  'ESPN+': <span className="font-bold text-red-600 text-sm">E+</span>,
  'Tidal': <span className="font-bold text-black text-sm">T</span>,
  'Google One': <span className="font-bold text-blue-500 text-sm">G</span>,
  'Microsoft 365': <span className="font-bold text-blue-600 text-sm">M</span>,
  'Peloton': <span className="font-bold text-red-500 text-sm">P</span>,
  'Noom': <span className="font-bold text-orange-500 text-sm">N</span>,
  'Calm': <span className="font-bold text-blue-300 text-sm">C</span>,
  'Headspace': <span className="font-bold text-orange-400 text-sm">H</span>,
  'DashPass': <span className="font-bold text-red-500 text-sm">D</span>,
  'Instacart+': <span className="font-bold text-green-500 text-sm">I</span>,
  'Uber One': <span className="font-bold text-black text-sm">U</span>,
  'ChatGPT Plus': <span className="font-bold text-green-600 text-sm">AI</span>,
};

export function ServiceIcon({ name, logoUrl }: { name: string; logoUrl?: string }) {
  const [imgError, setImgError] = useState(false);
  const icon = ICONS[name];

  if (logoUrl && !imgError) {
    return (
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm shrink-0 overflow-hidden">
        <img
          src={logoUrl}
          alt={`${name} logo`}
          onError={() => setImgError(true)}
          className="block h-6 w-6 object-contain"
        />
      </div>
    );
  }

  if (icon) {
    return (
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shadow-sm shrink-0">
        {icon}
      </div>
    );
  }

  const initial = name.charAt(0).toUpperCase();
  return (
    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold border border-primary/20 shrink-0">
      {initial}
    </div>
  );
}
