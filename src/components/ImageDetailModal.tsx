import { useState } from 'react';
import { X, Heart, Share2, MoreHorizontal, Sparkles, Tag, Wand2 } from 'lucide-react';
import type { Pin, Comment } from '../types';

interface ImageDetailModalProps {
  pin: Pin;
  onClose: () => void;
}

export default function ImageDetailModal({ pin, onClose }: ImageDetailModalProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [comment, setComment] = useState('');

  const mockComments: Comment[] = [
    {
      id: '1',
      pin_id: pin.id,
      user_id: 'user1',
      content: 'This is absolutely stunning! Love the colors and composition.',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      profile: {
        id: 'user1',
        username: 'sarah_designs',
        avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    },
    {
      id: '2',
      pin_id: pin.id,
      user_id: 'user2',
      content: 'Where can I find more like this?',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      profile: {
        id: 'user2',
        username: 'alex_creative',
        avatar_url: 'https://images.pexels.com/photos/1687675/pexels-photo-1687675.jpeg?auto=compress&cs=tinysrgb&w=200',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex animate-scale-in">
        <div className="flex-1 bg-gray-50 flex items-center justify-center overflow-hidden">
          <img
            src={pin.image_url}
            alt={pin.title}
            className="max-w-full max-h-[90vh] object-contain"
          />
        </div>

        <div className="w-[420px] flex flex-col bg-white">
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-2 rounded-full transition-all ${
                    isLiked ? 'bg-red-50' : 'hover:bg-gray-100'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'
                    }`}
                  />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Share2 className="w-5 h-5 text-gray-700" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowAIPanel(!showAIPanel)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:scale-105 transition-transform shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI Tools</span>
            </button>
          </div>

          {showAIPanel && (
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-b border-purple-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-500" />
                AI-Powered Features
              </h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 bg-white rounded-xl hover:shadow-md transition-shadow text-left">
                  <Tag className="w-5 h-5 text-purple-500" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Auto-Tag Objects</div>
                    <div className="text-xs text-gray-500">Detect and tag items in image</div>
                  </div>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-white rounded-xl hover:shadow-md transition-shadow text-left">
                  <Wand2 className="w-5 h-5 text-pink-500" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Find Similar</div>
                    <div className="text-xs text-gray-500">AI-powered recommendations</div>
                  </div>
                </button>
              </div>

              {pin.ai_tags && pin.ai_tags.length > 0 && (
                <div className="mt-4">
                  <div className="text-xs font-medium text-gray-600 mb-2">Detected Tags:</div>
                  <div className="flex flex-wrap gap-2">
                    {pin.ai_tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="px-3 py-1 bg-white rounded-full text-xs font-medium text-gray-700 border border-purple-200"
                      >
                        {tag.tag_name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">{pin.title}</h2>
                {pin.description && (
                  <p className="text-gray-600 text-sm leading-relaxed">{pin.description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-y border-gray-100 mb-4">
              <div className="flex items-center gap-3">
                {pin.profile?.avatar_url ? (
                  <img
                    src={pin.profile.avatar_url}
                    alt={pin.profile.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-400" />
                )}
                <div>
                  <div className="font-semibold text-gray-900">
                    {pin.profile?.username || 'Anonymous'}
                  </div>
                  <div className="text-sm text-gray-500">1.2k followers</div>
                </div>
              </div>
              <button className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-medium">
                Follow
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">
                Comments ({mockComments.length})
              </h3>
              {mockComments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <img
                    src={comment.profile?.avatar_url || ''}
                    alt={comment.profile?.username}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-sm text-gray-900">
                        {comment.profile?.username}
                      </span>
                      <span className="text-xs text-gray-400">2h</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-100">
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="flex-1 px-4 py-2 rounded-full bg-gray-50 border-none focus:bg-gray-100 focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
