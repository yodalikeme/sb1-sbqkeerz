import type { Database } from '../lib/supabase';
import type { LottoGame, GameConfig, DrawResult, PrizeDivision } from '../types/lottery';

type Game = Database['public']['Tables']['games']['Row'];
type Draw = Database['public']['Tables']['draws']['Row'];
type PrizeDivisionDB = Database['public']['Tables']['prize_divisions']['Row'];

// Convert Supabase game to GameConfig
export const gameToConfig = (game: Game): GameConfig => {
  return {
    id: game.id,
    name: game.name,
    logo: game.logo_url || '',
    drawDays: game.draw_days,
    drawTime: game.draw_time,
    nextDrawDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Default to tomorrow
    estimatedJackpot: game.estimated_jackpot || 'R0',
    backgroundColor: game.background_color,
    numberColor: game.number_color,
    bonusColor: game.bonus_color,
    totalBalls: game.total_balls,
    ballRange: {
      min: game.ball_range_min,
      max: game.ball_range_max
    },
    hasBonusBall: game.has_bonus_ball,
    bonusBallRange: game.bonus_ball_range_min && game.bonus_ball_range_max ? {
      min: game.bonus_ball_range_min,
      max: game.bonus_ball_range_max
    } : null,
    bonusBallName: game.bonus_ball_name,
    divisions: [] // This would need to be populated separately if needed
  };
};

// Convert Supabase draw to LottoGame
export const drawToLottoGame = (draw: Draw, game: Game): LottoGame => {
  return {
    id: draw.game_id,
    name: game.name,
    numbers: draw.numbers,
    bonusNumber: draw.bonus_number || undefined,
    powerball: draw.powerball || undefined,
    drawDate: draw.draw_date,
    nextDrawDate: draw.next_draw_date || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    estimatedJackpot: draw.estimated_jackpot
  };
};

// Convert Supabase draw with prizes to DrawResult
export const drawToResult = (draw: Draw & { prize_divisions: PrizeDivisionDB[] }): DrawResult => {
  const divisions: PrizeDivision[] = draw.prize_divisions
    .sort((a, b) => a.division - b.division)
    .map(pd => ({
      division: pd.division,
      match: pd.match_description,
      description: pd.match_description,
      winners: pd.winners,
      payout: pd.prize_per_winner,
      totalPrize: pd.total_division_prize
    }));

  return {
    drawNumber: draw.draw_number,
    drawDate: draw.draw_date,
    numbers: draw.numbers,
    bonusNumber: draw.bonus_number || undefined,
    powerball: draw.powerball || undefined,
    totalPrize: draw.total_prize_pool,
    divisions
  };
};

// Calculate next draw date based on game schedule
export const calculateNextDrawDate = (game: Game): string => {
  const now = new Date();
  const drawTime = game.draw_time.split(':');
  const drawHour = parseInt(drawTime[0]);
  const drawMinute = parseInt(drawTime[1]);

  if (game.draw_days.includes('Every day')) {
    // Daily draws - next draw is tomorrow at draw time
    const nextDraw = new Date(now);
    nextDraw.setDate(now.getDate() + 1);
    nextDraw.setHours(drawHour, drawMinute, 0, 0);
    return nextDraw.toISOString();
  }

  // Find next draw day
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = now.getDay();
  
  let daysUntilNext = 7; // Default to next week
  
  for (const drawDay of game.draw_days) {
    const drawDayIndex = dayNames.indexOf(drawDay);
    if (drawDayIndex !== -1) {
      let daysUntil = drawDayIndex - currentDay;
      if (daysUntil <= 0) {
        daysUntil += 7; // Next week
      }
      if (daysUntil < daysUntilNext) {
        daysUntilNext = daysUntil;
      }
    }
  }

  const nextDraw = new Date(now);
  nextDraw.setDate(now.getDate() + daysUntilNext);
  nextDraw.setHours(drawHour, drawMinute, 0, 0);
  
  return nextDraw.toISOString();
};