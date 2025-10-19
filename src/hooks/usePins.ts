import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Pin } from '../types';

export function usePins() {
  const [pins, setPins] = useState<Pin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPins();
  }, []);

  async function fetchPins() {
    try {
      const { data, error } = await supabase
        .from('pins')
        .select(`
          *,
          profile:profiles(id, username, avatar_url),
          ai_tags(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const pinsWithCounts = data?.map((pin) => ({
        ...pin,
        likes_count: Math.floor(Math.random() * 500),
        comments_count: Math.floor(Math.random() * 50),
      })) || [];

      setPins(pinsWithCounts);
    } catch (error) {
      console.error('Error fetching pins:', error);
    } finally {
      setLoading(false);
    }
  }

  return { pins, loading, refetch: fetchPins };
}
