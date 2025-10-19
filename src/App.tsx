import { useState } from 'react';
import Header from './components/Header';
import TabNav from './components/TabNav';
import MasonryGrid from './components/MasonryGrid';
import PinCard from './components/PinCard';
import ImageDetailModal from './components/ImageDetailModal';
import { usePins } from './hooks/usePins';
import type { Pin } from './types';

const SAMPLE_PINS: Pin[] = [
  {
    id: '1',
    user_id: 'sample1',
    title: 'Modern Minimalist Interior Design',
    description: 'Clean lines and natural materials create a serene living space',
    image_url: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample1',
      username: 'interior_dreams',
      avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 234,
    comments_count: 12,
    ai_tags: [
      { id: '1', pin_id: '1', tag_name: 'furniture', confidence_score: 0.95, tag_type: 'object', created_at: new Date().toISOString() },
      { id: '2', pin_id: '1', tag_name: 'modern', confidence_score: 0.89, tag_type: 'style', created_at: new Date().toISOString() },
    ],
  },
  {
    id: '2',
    user_id: 'sample2',
    title: 'Boho Chic Fashion Inspiration',
    description: 'Effortless style with earthy tones and flowing fabrics',
    image_url: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample2',
      username: 'fashionista_daily',
      avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 567,
    comments_count: 28,
  },
  {
    id: '3',
    user_id: 'sample3',
    title: 'Sunset Coastal Photography',
    description: 'Golden hour magic by the ocean',
    image_url: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample3',
      username: 'travel_captures',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 892,
    comments_count: 45,
    ai_tags: [
      { id: '3', pin_id: '3', tag_name: 'ocean', confidence_score: 0.92, tag_type: 'scene', created_at: new Date().toISOString() },
      { id: '4', pin_id: '3', tag_name: 'sunset', confidence_score: 0.88, tag_type: 'scene', created_at: new Date().toISOString() },
    ],
  },
  {
    id: '4',
    user_id: 'sample4',
    title: 'Gourmet Breakfast Bowl',
    description: 'Healthy and delicious morning inspiration',
    image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample4',
      username: 'foodie_life',
      avatar_url: 'https://images.pexels.com/photos/1687675/pexels-photo-1687675.jpeg?auto=compress&cs=tinysrgb&w=200',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 423,
    comments_count: 19,
  },
  {
    id: '5',
    user_id: 'sample5',
    title: 'Abstract Watercolor Art',
    description: 'Flowing colors and organic shapes',
    image_url: 'https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg?auto=compress&cs=tinysrgb&w=700',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample5',
      username: 'art_collective',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 345,
    comments_count: 22,
  },
  {
    id: '6',
    user_id: 'sample6',
    title: 'Natural Makeup Tutorial',
    description: 'Soft glam for everyday beauty',
    image_url: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample6',
      username: 'beauty_guru',
      avatar_url: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 678,
    comments_count: 34,
    ai_tags: [
      { id: '5', pin_id: '6', tag_name: 'makeup', confidence_score: 0.94, tag_type: 'object', created_at: new Date().toISOString() },
      { id: '6', pin_id: '6', tag_name: 'natural', confidence_score: 0.87, tag_type: 'style', created_at: new Date().toISOString() },
    ],
  },
  {
    id: '7',
    user_id: 'sample7',
    title: 'Cozy Reading Nook',
    description: 'Perfect corner for book lovers',
    image_url: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=700',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample7',
      username: 'home_haven',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 512,
    comments_count: 27,
  },
  {
    id: '8',
    user_id: 'sample8',
    title: 'Mountain Adventure Hiking',
    description: 'Breathtaking views from the summit',
    image_url: 'https://images.pexels.com/photos/1624438/pexels-photo-1624438.jpeg?auto=compress&cs=tinysrgb&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    profile: {
      id: 'sample8',
      username: 'adventure_seeker',
      avatar_url: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    likes_count: 756,
    comments_count: 41,
  },
];

function App() {
  const { pins, loading } = usePins();
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);

  const displayPins = pins.length > 0 ? pins : SAMPLE_PINS;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-200 border-t-rose-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading inspiration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <TabNav />

      <main className="pt-[145px] pb-8">
        <MasonryGrid>
          {displayPins.map((pin) => (
            <div key={pin.id} className="break-inside-avoid mb-4">
              <PinCard pin={pin} onClick={() => setSelectedPin(pin)} />
            </div>
          ))}
        </MasonryGrid>
      </main>

      {selectedPin && (
        <ImageDetailModal
          pin={selectedPin}
          onClose={() => setSelectedPin(null)}
        />
      )}
    </div>
  );
}

export default App;
