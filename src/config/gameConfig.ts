import { useGames } from '../hooks/useSupabaseData';
import { gameToConfig } from '../utils/supabaseAdapters';
import type { GameConfig } from '../types/lottery';
import { useState, useEffect } from 'react';

// Hook to get game configs from Supabase
export const useGameConfigs = () => {
  const { games, loading, error } = useGames();
  
  const gameConfigs = games.map(gameToConfig);
  
  return { gameConfigs, loading, error };
};

// Hook to get a single game config
export const useGameConfig = (gameId: string) => {
  const { gameConfigs, loading, error } = useGameConfigs();
  
  const gameConfig = gameConfigs.find(config => config.id === gameId);
  
  return { gameConfig, loading, error };
};

// Fallback functions for backward compatibility
let cachedGameConfigs: GameConfig[] = [];

// Initialize game configs from Supabase
export const initializeGameConfigs = async () => {
  try {
    const { supabase } = await import('../lib/supabase');
    const { data, error } = await supabase
      .from('games')
      .select('*')
      .order('name');
    
    if (error) throw error;
    
    const { gameToConfig } = await import('../utils/supabaseAdapters');
    cachedGameConfigs = (data || []).map(gameToConfig);
  } catch (error) {
    console.error('Failed to initialize game configs:', error);
  }
};

export const gameConfigs = cachedGameConfigs;

export const getGameConfig = (gameId: string): GameConfig | undefined => {
  return cachedGameConfigs.find(config => config.id === gameId);
};

export const getGamesByDrawDay = (day: string): GameConfig[] => {
  return cachedGameConfigs.filter(config => 
    config.drawDays.some(drawDay => 
      drawDay.toLowerCase().includes(day.toLowerCase())
    )
  );
};