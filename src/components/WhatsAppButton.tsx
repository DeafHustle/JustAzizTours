import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [isTooltipVisible, setIsTooltipVisible] = useState(true);
  const whatsappLink = "https://wa.me/255782822197?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip */}
      {isTooltipVisible && (
        <div className="relative bg-white rounded-2xl shadow-xl shadow-night-900/20 p-4 max-w-[260px] animate-fade-in">
          <button
            onClick={() => setIsTooltipVisible(false)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-night-200 rounded-full flex items-center justify-center text-night-600 hover:bg-night-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-night-900 font-semibold mb-1">Chat with Aziz! 👋</p>
          <p className="text-night-600 text-sm">
            Got questions? Send a message and I'll respond within 2 hours.
          </p>
          {/* Tooltip arrow */}
          <div className="absolute right-8 bottom-0 translate-y-full">
            <div className="w-3 h-3 bg-white transform rotate-45 -translate-y-1.5" />
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#25D366]/30 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40 transition-all duration-300 whatsapp-pulse"
        onMouseEnter={() => setIsTooltipVisible(true)}
      >
        <MessageCircle className="w-7 h-7" />
        
        {/* Online indicator */}
        <span className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full border-2 border-[#25D366]">
          <span className="absolute inset-0.5 bg-savanna-400 rounded-full animate-pulse" />
        </span>
      </a>
    </div>
  );
}
