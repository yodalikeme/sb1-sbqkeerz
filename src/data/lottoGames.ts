import { useState, useEffect } from 'react';
import { useLatestDraws, useGames } from '../hooks/useSupabaseData';
import { drawToLottoGame, calculateNextDrawDate } from '../utils/supabaseAdapters';
import type { LottoGame } from '../types/lottery';

// Hook to get lotto games from Supabase
export const useLottoGames = () => {
  const { latestDraws, loading: drawsLoading, error: drawsError } = useLatestDraws();
  const { games, loading: gamesLoading, error: gamesError } = useGames();
  const [lottoGames, setLottoGames] = useState<LottoGame[]>([]);

  useEffect(() => {
    if (!drawsLoading && !gamesLoading && latestDraws.length > 0 && games.length > 0) {
      const gamesMap = new Map(games.map(game => [game.id, game]));
      
      const convertedGames = latestDraws.map(draw => {
        const game = gamesMap.get(draw.game_id);
        if (!game) return null;
        
        return {
          ...drawToLottoGame(draw, game),
          nextDrawDate: calculateNextDrawDate(game)
        };
      }).filter(Boolean) as LottoGame[];
      
      setLottoGames(convertedGames);
    }
  }, [latestDraws, games, drawsLoading, gamesLoading]);

  return {
    lottoGames,
    loading: drawsLoading || gamesLoading,
    error: drawsError || gamesError
  };
};

// Fallback export for backward compatibility
export const lottoGames: LottoGame[] = [];