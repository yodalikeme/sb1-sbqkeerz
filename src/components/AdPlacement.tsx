import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface Advertisement {
  id: string;
  name: string;
  position: string;
  content: string;
  link_url?: string;
  is_active: boolean;
  start_date?: string;
  end_date?: string;
  click_count: number;
  impression_count: number;
}

interface AdPlacementProps {
  position: string;
  className?: string;
}

export const AdPlacement: React.FC<AdPlacementProps> = ({ position, className = '' }) => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAds();
  }, [position]);

  const fetchAds = async () => {
    try {
      const { data, error } = await supabase
        .from('advertisements')
        .select('*')
        .eq('position', position)
        .eq('is_active', true);

      if (error) throw error;

      // Filter ads based on date range
      const now = new Date();
      const activeAds = (data || []).filter(ad => {
        const startDate = ad.start_date ? new Date(ad.start_date) : null;
        const endDate = ad.end_date ? new Date(ad.end_date) : null;
        
        if (startDate && startDate > now) return false;
        if (endDate && endDate < now) return false;
        
        return true;
      });

      setAds(activeAds);
    } catch (error) {
      console.error('Error fetching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const trackImpression = async (adId: string) => {
    try {
      await supabase.rpc('increment_impression_count', { ad_id: adId });
    } catch (error) {
      console.error('Error tracking impression:', error);
    }
  };

  const trackClick = async (adId: string) => {
    try {
      await supabase.rpc('increment_click_count', { ad_id: adId });
    } catch (error) {
      console.error('Error tracking click:', error);
    }
  };

  const handleAdClick = (ad: Advertisement) => {
    trackClick(ad.id);
    if (ad.link_url) {
      window.open(ad.link_url, '_blank');
    }
  };

  // Track impressions when ads are loaded
  useEffect(() => {
    ads.forEach(ad => {
      trackImpression(ad.id);
    });
  }, [ads]);

  if (loading || ads.length === 0) {
    return null;
  }

  return (
    <div className={`ad-placement ad-position-${position} ${className}`}>
      {ads.map((ad) => (
        <div
          key={ad.id}
          className={`advertisement ${ad.link_url ? 'cursor-pointer' : ''}`}
          onClick={() => ad.link_url && handleAdClick(ad)}
          dangerouslySetInnerHTML={{ __html: ad.content }}
        />
      ))}
    </div>
  );
};