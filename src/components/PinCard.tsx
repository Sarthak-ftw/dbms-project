import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Sparkles } from 'lucide-react';
import type { Pin } from '../types';

interface PinCardProps {
  pin: Pin;
  onClick: () => void;
}

export default function PinCard({ pin, onClick }: PinCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02]"
      style={{
        boxShadow: isHovered
          ? '0 10px 40px rgba(0,0,0,0.12)'
          : '0 2px 12px rgba(0,0,0,0.06)',
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {!imageLoaded && (
          <div className="w-full aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse" />
        )}
        <img
          src={pin.image_url}
          alt={pin.title}
          className={`w-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="p-2.5 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <Bookmark className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {pin.ai_tags && pin.ai_tags.length > 0 && (
          <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              <span className="text-xs font-medium text-gray-700">AI Tagged</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {pin.title}
        </h3>

        {pin.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {pin.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {pin.profile?.avatar_url ? (
              <img
                src={pin.profile.avatar_url}
                alt={pin.profile.username}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-400" />
            )}
            <span className="text-sm font-medium text-gray-700">
              {pin.profile?.username || 'Anonymous'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-gray-500">
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span className="text-xs">{pin.likes_count || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">{pin.comments_count || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
