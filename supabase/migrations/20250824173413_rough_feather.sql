/*
  # Seed Initial Lottery Data

  1. Insert game configurations
  2. Insert sample draw results
  3. Insert sample prize divisions
*/

-- Insert game configurations
INSERT INTO games (id, name, logo_url, draw_days, draw_time, background_color, number_color, bonus_color, total_balls, ball_range_min, ball_range_max, has_bonus_ball, bonus_ball_range_min, bonus_ball_range_max, bonus_ball_name) VALUES
('lotto', 'LOTTO', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lotto.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-green-600', 'bg-[#009245]', 'bg-[#FBB03B]', 6, 1, 52, false, 1, 52, 'Bonus Ball'),
('lotto-plus-1', 'LOTTO PLUS 1', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lottoplus1.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-blue-600', 'bg-[#0071BC]', 'bg-[#F7931E]', 6, 1, 52, false, 1, 52, 'Bonus Ball'),
('lotto-plus-2', 'LOTTO PLUS 2', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lottoplus2.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-purple-600', 'bg-[#662D91]', 'bg-[#EC008C]', 6, 1, 52, false, 1, 52, 'Bonus Ball'),
('powerball', 'POWERBALL', 'https://content.nationallottery.co.za/images/siteImg/icons/game_powerball.png', ARRAY['Tuesday', 'Friday'], '21:00', 'bg-yellow-600', 'bg-[#FBB03B]', 'bg-[#ED1C24]', 5, 1, 50, true, 1, 20, 'Powerball'),
('powerball-plus', 'POWERBALL PLUS', 'https://content.nationallottery.co.za/images/siteImg/icons/game_powerballplus.png', ARRAY['Tuesday', 'Friday'], '21:00', 'bg-red-600', 'bg-[#ED1C24]', 'bg-[#0071BC]', 5, 1, 50, true, 1, 20, 'Powerball'),
('daily-lotto', 'DAILY LOTTO', 'https://content.nationallottery.co.za/images/siteImg/icons/game_dailylotto.png', ARRAY['Every day'], '21:00', 'bg-teal-600', 'bg-[#00A79D]', 'bg-[#00A79D]', 5, 1, 36, false, null, null, null)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  logo_url = EXCLUDED.logo_url,
  draw_days = EXCLUDED.draw_days,
  draw_time = EXCLUDED.draw_time,
  background_color = EXCLUDED.background_color,
  number_color = EXCLUDED.number_color,
  bonus_color = EXCLUDED.bonus_color,
  total_balls = EXCLUDED.total_balls,
  ball_range_min = EXCLUDED.ball_range_min,
  ball_range_max = EXCLUDED.ball_range_max,
  has_bonus_ball = EXCLUDED.has_bonus_ball,
  bonus_ball_range_min = EXCLUDED.bonus_ball_range_min,
  bonus_ball_range_max = EXCLUDED.bonus_ball_range_max,
  bonus_ball_name = EXCLUDED.bonus_ball_name,
  updated_at = now();

-- Insert sample draws for LOTTO
INSERT INTO draws (game_id, draw_number, draw_date, numbers, bonus_number, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('lotto', 2424, '2024-03-20', ARRAY[7, 13, 21, 29, 36, 42], 48, 'R15,000,000', '2024-03-23 20:30:00', 'R18,000,000'),
('lotto', 2423, '2024-03-16', ARRAY[3, 15, 22, 31, 38, 45], 12, 'R12,500,000', '2024-03-20 20:30:00', 'R15,000,000')
ON CONFLICT (game_id, draw_number) DO NOTHING;

-- Insert sample draws for POWERBALL
INSERT INTO draws (game_id, draw_number, draw_date, numbers, powerball, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('powerball', 1524, '2024-03-19', ARRAY[5, 12, 25, 38, 41], 7, 'R28,000,000', '2024-03-22 21:00:00', 'R32,000,000'),
('powerball', 1523, '2024-03-15', ARRAY[8, 17, 26, 35, 44], 10, 'R25,000,000', '2024-03-19 21:00:00', 'R28,000,000')
ON CONFLICT (game_id, draw_number) DO NOTHING;

-- Insert sample prize divisions for LOTTO draw 2424
DO $$
DECLARE
    lotto_draw_id uuid;
BEGIN
    SELECT id INTO lotto_draw_id FROM draws WHERE game_id = 'lotto' AND draw_number = 2424;
    
    IF lotto_draw_id IS NOT NULL THEN
        INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
        (lotto_draw_id, 1, 'Match 6', 1, 'R7,500,000', 'R7,500,000'),
        (lotto_draw_id, 2, 'Match 5 + Bonus', 3, 'R139,645', 'R418,935'),
        (lotto_draw_id, 3, 'Match 5', 75, 'R5,123', 'R384,225'),
        (lotto_draw_id, 4, 'Match 4 + Bonus', 156, 'R2,456', 'R383,136'),
        (lotto_draw_id, 5, 'Match 4', 3245, 'R156', 'R506,220'),
        (lotto_draw_id, 6, 'Match 3 + Bonus', 4521, 'R123', 'R556,083'),
        (lotto_draw_id, 7, 'Match 3', 62458, 'R50', 'R3,122,900')
        ON CONFLICT DO NOTHING;
    END IF;
END $$;

-- Insert sample prize divisions for POWERBALL draw 1524
DO $$
DECLARE
    powerball_draw_id uuid;
BEGIN
    SELECT id INTO powerball_draw_id FROM draws WHERE game_id = 'powerball' AND draw_number = 1524;
    
    IF powerball_draw_id IS NOT NULL THEN
        INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
        (powerball_draw_id, 1, 'Match 5 + Powerball', 0, 'R0', 'R0'),
        (powerball_draw_id, 2, 'Match 5', 2, 'R308,454', 'R616,908'),
        (powerball_draw_id, 3, 'Match 4 + Powerball', 15, 'R24,562', 'R368,430'),
        (powerball_draw_id, 4, 'Match 4', 345, 'R1,123', 'R387,435'),
        (powerball_draw_id, 5, 'Match 3 + Powerball', 785, 'R523', 'R410,555'),
        (powerball_draw_id, 6, 'Match 3', 15678, 'R23', 'R360,594'),
        (powerball_draw_id, 7, 'Match 2 + Powerball', 12546, 'R15', 'R188,190'),
        (powerball_draw_id, 8, 'Match 1 + Powerball', 65478, 'R10', 'R654,780'),
        (powerball_draw_id, 9, 'Match Powerball', 98745, 'R5', 'R493,725')
        ON CONFLICT DO NOTHING;
    END IF;
END $$;