/*
  # Populate Prize Divisions for Sample Draws

  1. Prize Divisions
    - Add realistic prize breakdowns for each draw
    - Different division structures for each game type
    - Realistic winner counts and prize amounts

  2. Game Types
    - LOTTO/LOTTO PLUS: 7 divisions (Match 6 down to Match 3)
    - POWERBALL/POWERBALL PLUS: 9 divisions (Match 5+PB down to Match PB only)
    - DAILY LOTTO: 4 divisions (Match 5 down to Match 2)
*/

-- Get draw IDs for prize division inserts
DO $$
DECLARE
    lotto_draw_id uuid;
    lotto_plus_1_draw_id uuid;
    lotto_plus_2_draw_id uuid;
    powerball_draw_id uuid;
    powerball_plus_draw_id uuid;
    daily_lotto_draw_id uuid;
BEGIN
    -- Insert prize divisions for latest LOTTO draw
    SELECT id INTO lotto_draw_id FROM draws WHERE game_id = 'lotto' AND draw_number = 2434;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (lotto_draw_id, 1, 'Match 6', 1, 'R7,500,000', 'R7,500,000'),
    (lotto_draw_id, 2, 'Match 5 + Bonus', 3, 'R139,645', 'R418,935'),
    (lotto_draw_id, 3, 'Match 5', 75, 'R5,123', 'R384,225'),
    (lotto_draw_id, 4, 'Match 4 + Bonus', 156, 'R2,456', 'R383,136'),
    (lotto_draw_id, 5, 'Match 4', 3245, 'R156', 'R506,220'),
    (lotto_draw_id, 6, 'Match 3 + Bonus', 4521, 'R123', 'R556,083'),
    (lotto_draw_id, 7, 'Match 3', 62458, 'R50', 'R3,122,900');

    -- Insert prize divisions for latest LOTTO PLUS 1 draw
    SELECT id INTO lotto_plus_1_draw_id FROM draws WHERE game_id = 'lotto-plus-1' AND draw_number = 2434;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (lotto_plus_1_draw_id, 1, 'Match 6', 0, 'R0', 'R0'),
    (lotto_plus_1_draw_id, 2, 'Match 5 + Bonus', 2, 'R154,325', 'R308,650'),
    (lotto_plus_1_draw_id, 3, 'Match 5', 85, 'R4,856', 'R412,760'),
    (lotto_plus_1_draw_id, 4, 'Match 4 + Bonus', 178, 'R2,123', 'R377,894'),
    (lotto_plus_1_draw_id, 5, 'Match 4', 3567, 'R145', 'R517,215'),
    (lotto_plus_1_draw_id, 6, 'Match 3 + Bonus', 4789, 'R115', 'R550,735'),
    (lotto_plus_1_draw_id, 7, 'Match 3', 65789, 'R45', 'R2,960,505');

    -- Insert prize divisions for latest LOTTO PLUS 2 draw
    SELECT id INTO lotto_plus_2_draw_id FROM draws WHERE game_id = 'lotto-plus-2' AND draw_number = 2434;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (lotto_plus_2_draw_id, 1, 'Match 6', 1, 'R1,400,000', 'R1,400,000'),
    (lotto_plus_2_draw_id, 2, 'Match 5 + Bonus', 1, 'R98,456', 'R98,456'),
    (lotto_plus_2_draw_id, 3, 'Match 5', 67, 'R3,245', 'R217,415'),
    (lotto_plus_2_draw_id, 4, 'Match 4 + Bonus', 134, 'R1,567', 'R209,978'),
    (lotto_plus_2_draw_id, 5, 'Match 4', 2890, 'R98', 'R283,220'),
    (lotto_plus_2_draw_id, 6, 'Match 3 + Bonus', 3456, 'R78', 'R269,568'),
    (lotto_plus_2_draw_id, 7, 'Match 3', 54321, 'R25', 'R1,358,025');

    -- Insert prize divisions for latest POWERBALL draw
    SELECT id INTO powerball_draw_id FROM draws WHERE game_id = 'powerball' AND draw_number = 1534;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (powerball_draw_id, 1, 'Match 5 + Powerball', 0, 'R0', 'R0'),
    (powerball_draw_id, 2, 'Match 5', 2, 'R308,454', 'R616,908'),
    (powerball_draw_id, 3, 'Match 4 + Powerball', 15, 'R24,562', 'R368,430'),
    (powerball_draw_id, 4, 'Match 4', 345, 'R1,123', 'R387,435'),
    (powerball_draw_id, 5, 'Match 3 + Powerball', 785, 'R523', 'R410,555'),
    (powerball_draw_id, 6, 'Match 3', 15678, 'R23', 'R360,594'),
    (powerball_draw_id, 7, 'Match 2 + Powerball', 12546, 'R15', 'R188,190'),
    (powerball_draw_id, 8, 'Match 1 + Powerball', 65478, 'R10', 'R654,780'),
    (powerball_draw_id, 9, 'Match Powerball', 98745, 'R5', 'R493,725');

    -- Insert prize divisions for latest POWERBALL PLUS draw
    SELECT id INTO powerball_plus_draw_id FROM draws WHERE game_id = 'powerball-plus' AND draw_number = 1534;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (powerball_plus_draw_id, 1, 'Match 5 + Powerball', 1, 'R4,000,000', 'R4,000,000'),
    (powerball_plus_draw_id, 2, 'Match 5', 3, 'R185,654', 'R556,962'),
    (powerball_plus_draw_id, 3, 'Match 4 + Powerball', 18, 'R15,456', 'R278,208'),
    (powerball_plus_draw_id, 4, 'Match 4', 278, 'R756', 'R210,168'),
    (powerball_plus_draw_id, 5, 'Match 3 + Powerball', 656, 'R398', 'R261,088'),
    (powerball_plus_draw_id, 6, 'Match 3', 12789, 'R18', 'R230,202'),
    (powerball_plus_draw_id, 7, 'Match 2 + Powerball', 10567, 'R12', 'R126,804'),
    (powerball_plus_draw_id, 8, 'Match 1 + Powerball', 54954, 'R8', 'R439,632'),
    (powerball_plus_draw_id, 9, 'Match Powerball', 82456, 'R4', 'R329,824');

    -- Insert prize divisions for latest DAILY LOTTO draw
    SELECT id INTO daily_lotto_draw_id FROM draws WHERE game_id = 'daily-lotto' AND draw_number = 3245;
    
    INSERT INTO prize_divisions (draw_id, division, match_description, winners, prize_per_winner, total_division_prize) VALUES
    (daily_lotto_draw_id, 1, 'Match 5', 2, 'R125,000', 'R250,000'),
    (daily_lotto_draw_id, 2, 'Match 4', 89, 'R1,234', 'R109,826'),
    (daily_lotto_draw_id, 3, 'Match 3', 2456, 'R45', 'R110,520'),
    (daily_lotto_draw_id, 4, 'Match 2', 23567, 'R12', 'R282,804');

END $$;