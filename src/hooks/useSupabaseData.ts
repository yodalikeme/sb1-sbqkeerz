import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';

type Game = Database['public']['Tables']['games']['Row'];
type Draw = Database['public']['Tables']['draws']['Row'];
type PrizeDivision = Database['public']['Tables']['prize_divisions']['Row'];

export interface DrawWithPrizes extends Draw {
  prize_divisions: PrizeDivision[];
}

// Hook to fetch all games
export const useGames = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const { data, error } = await supabase
          .from('games')
          .select('*')
          .order('name');

        if (error) throw error;
        setGames(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return { games, loading, error };
};

// Hook to fetch draws for a specific game
export const useDraws = (gameId?: string, limit?: number) => {
  const [draws, setDraws] = useState<DrawWithPrizes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDraws = async () => {
      if (!gameId) {
        setDraws([]);
        setLoading(false);
        return;
      }

      try {
        let query = supabase
          .from('draws')
          .select(`
            *,
            prize_divisions (*)
          `)
          .eq('game_id', gameId)
          .order('draw_date', { ascending: false });

        if (limit) {
          query = query.limit(limit);
        }

        const { data, error } = await query;

        if (error) throw error;
        setDraws(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchDraws();
  }, [gameId, limit]);

  return { draws, loading, error };
};

// Hook to fetch latest draw for each game
export const useLatestDraws = () => {
  const [latestDraws, setLatestDraws] = useState<DrawWithPrizes[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLatestDraws = async () => {
      try {
        // First get all games
        const { data: games, error: gamesError } = await supabase
          .from('games')
          .select('id');

        if (gamesError) throw gamesError;

        // Then get the latest draw for each game
        const latestDrawsPromises = games.map(async (game) => {
          const { data, error } = await supabase
            .from('draws')
            .select(`
              *,
              prize_divisions (*)
            `)
            .eq('game_id', game.id)
            .order('draw_date', { ascending: false })
            .limit(1)
            .maybeSingle();

          if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "no rows returned"
          return data;
        });

        const results = await Promise.all(latestDrawsPromises);
        setLatestDraws(results.filter(Boolean) as DrawWithPrizes[]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchLatestDraws();
  }, []);

  return { latestDraws, loading, error };
};

// Hook to fetch a specific game
export const useGame = (gameId?: string) => {
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGame = async () => {
      if (!gameId) {
        setGame(null);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('games')
          .select('*')
          .eq('id', gameId)
          .single();

        if (error) throw error;
        setGame(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [gameId]);

  return { game, loading, error };
};

// Hook to search draws
export const useSearchDraws = (gameId?: string, searchTerm?: string) => {
  const [draws, setDraws] = useState<DrawWithPrizes[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const searchDraws = async () => {
      if (!gameId) {
        setDraws([]);
        return;
      }

      setLoading(true);
      try {
        let query = supabase
          .from('draws')
          .select(`
            *,
            prize_divisions (*)
          `)
          .eq('game_id', gameId)
          .order('draw_date', { ascending: false });

        // If there's a search term, filter by draw number or date
        if (searchTerm) {
          // Try to parse as number for draw_number search
          const drawNumber = parseInt(searchTerm);
          if (!isNaN(drawNumber)) {
            query = query.eq('draw_number', drawNumber);
          } else {
            // Search by date
            query = query.ilike('draw_date', `%${searchTerm}%`);
          }
        }

        const { data, error } = await query;

        if (error) throw error;
        setDraws(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    searchDraws();
  }, [gameId, searchTerm]);

  return { draws, loading, error };
};