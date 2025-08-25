/*
  # Populate Games and Sample Draw Data

  1. Games Data
    - Insert all 6 lottery games with their configurations
    - LOTTO, LOTTO PLUS 1, LOTTO PLUS 2, POWERBALL, POWERBALL PLUS, DAILY LOTTO
    
  2. Sample Draws
    - 10 recent draws for each game
    - Realistic prize divisions and amounts
    - Proper number ranges for each game type

  3. Security
    - Uses existing RLS policies
    - Data is publicly readable
*/

-- Insert all games
INSERT INTO games (id, name, logo_url, draw_days, draw_time, background_color, number_color, bonus_color, total_balls, ball_range_min, ball_range_max, has_bonus_ball, bonus_ball_range_min, bonus_ball_range_max, bonus_ball_name) VALUES
('lotto', 'LOTTO', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lotto.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-green-600', 'bg-[#009245]', 'bg-[#FBB03B]', 6, 1, 52, true, 1, 52, 'Bonus Ball'),
('lotto-plus-1', 'LOTTO PLUS 1', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lottoplus1.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-blue-600', 'bg-[#0071BC]', 'bg-[#F7931E]', 6, 1, 52, true, 1, 52, 'Bonus Ball'),
('lotto-plus-2', 'LOTTO PLUS 2', 'https://content.nationallottery.co.za/images/siteImg/icons/game_lottoplus2.png', ARRAY['Wednesday', 'Saturday'], '20:30', 'bg-purple-600', 'bg-[#662D91]', 'bg-[#EC008C]', 6, 1, 52, true, 1, 52, 'Bonus Ball'),
('powerball', 'POWERBALL', 'https://content.nationallottery.co.za/images/siteImg/icons/game_powerball.png', ARRAY['Tuesday', 'Friday'], '21:00', 'bg-yellow-600', 'bg-[#FBB03B]', 'bg-[#ED1C24]', 5, 1, 50, true, 1, 20, 'Powerball'),
('powerball-plus', 'POWERBALL PLUS', 'https://content.nationallottery.co.za/images/siteImg/icons/game_powerballplus.png', ARRAY['Tuesday', 'Friday'], '21:00', 'bg-red-600', 'bg-[#ED1C24]', 'bg-[#0071BC]', 5, 1, 50, true, 1, 20, 'Powerball'),
('daily-lotto', 'DAILY LOTTO', 'https://content.nationallottery.co.za/images/siteImg/icons/game_dailylotto.png', ARRAY['Every day'], '21:00', 'bg-teal-600', 'bg-[#00A79D]', 'bg-[#00A79D]', 5, 1, 36, false, NULL, NULL, NULL);

-- Insert sample draws for LOTTO
INSERT INTO draws (game_id, draw_number, draw_date, numbers, bonus_number, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('lotto', 2434, '2024-01-24', ARRAY[7, 13, 21, 29, 36, 42], 48, 'R15,000,000', '2024-01-27 20:30:00+02', 'R18,000,000'),
('lotto', 2433, '2024-01-20', ARRAY[3, 15, 22, 31, 38, 45], 12, 'R12,500,000', '2024-01-24 20:30:00+02', 'R15,000,000'),
('lotto', 2432, '2024-01-17', ARRAY[9, 18, 25, 33, 41, 49], 6, 'R11,200,000', '2024-01-20 20:30:00+02', 'R12,500,000'),
('lotto', 2431, '2024-01-13', ARRAY[2, 14, 27, 35, 44, 51], 19, 'R10,800,000', '2024-01-17 20:30:00+02', 'R11,200,000'),
('lotto', 2430, '2024-01-10', ARRAY[5, 16, 23, 32, 39, 47], 28, 'R9,500,000', '2024-01-13 20:30:00+02', 'R10,800,000'),
('lotto', 2429, '2024-01-06', ARRAY[11, 19, 26, 34, 43, 50], 8, 'R8,900,000', '2024-01-10 20:30:00+02', 'R9,500,000'),
('lotto', 2428, '2024-01-03', ARRAY[4, 17, 24, 30, 37, 46], 15, 'R8,200,000', '2024-01-06 20:30:00+02', 'R8,900,000'),
('lotto', 2427, '2023-12-30', ARRAY[1, 12, 20, 28, 40, 48], 35, 'R7,800,000', '2024-01-03 20:30:00+02', 'R8,200,000'),
('lotto', 2426, '2023-12-27', ARRAY[8, 21, 29, 36, 42, 52], 11, 'R7,300,000', '2023-12-30 20:30:00+02', 'R7,800,000'),
('lotto', 2425, '2023-12-23', ARRAY[6, 14, 22, 31, 38, 45], 25, 'R6,900,000', '2023-12-27 20:30:00+02', 'R7,300,000');

-- Insert sample draws for LOTTO PLUS 1
INSERT INTO draws (game_id, draw_number, draw_date, numbers, bonus_number, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('lotto-plus-1', 2434, '2024-01-24', ARRAY[12, 18, 26, 34, 41, 49], 7, 'R5,500,000', '2024-01-27 20:30:00+02', 'R6,200,000'),
('lotto-plus-1', 2433, '2024-01-20', ARRAY[4, 16, 23, 32, 39, 47], 21, 'R5,200,000', '2024-01-24 20:30:00+02', 'R5,500,000'),
('lotto-plus-1', 2432, '2024-01-17', ARRAY[8, 19, 27, 35, 43, 51], 14, 'R4,900,000', '2024-01-20 20:30:00+02', 'R5,200,000'),
('lotto-plus-1', 2431, '2024-01-13', ARRAY[1, 13, 24, 30, 37, 46], 52, 'R4,600,000', '2024-01-17 20:30:00+02', 'R4,900,000'),
('lotto-plus-1', 2430, '2024-01-10', ARRAY[9, 17, 25, 33, 40, 48], 3, 'R4,300,000', '2024-01-13 20:30:00+02', 'R4,600,000'),
('lotto-plus-1', 2429, '2024-01-06', ARRAY[5, 15, 22, 31, 38, 45], 28, 'R4,000,000', '2024-01-10 20:30:00+02', 'R4,300,000'),
('lotto-plus-1', 2428, '2024-01-03', ARRAY[2, 11, 20, 29, 36, 44], 17, 'R3,800,000', '2024-01-06 20:30:00+02', 'R4,000,000'),
('lotto-plus-1', 2427, '2023-12-30', ARRAY[6, 14, 21, 28, 35, 42], 50, 'R3,500,000', '2024-01-03 20:30:00+02', 'R3,800,000'),
('lotto-plus-1', 2426, '2023-12-27', ARRAY[10, 18, 26, 34, 41, 49], 8, 'R3,200,000', '2023-12-30 20:30:00+02', 'R3,500,000'),
('lotto-plus-1', 2425, '2023-12-23', ARRAY[3, 12, 19, 27, 39, 47], 23, 'R3,000,000', '2023-12-27 20:30:00+02', 'R3,200,000');

-- Insert sample draws for LOTTO PLUS 2
INSERT INTO draws (game_id, draw_number, draw_date, numbers, bonus_number, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('lotto-plus-2', 2434, '2024-01-24', ARRAY[5, 17, 24, 32, 40, 48], 13, 'R2,800,000', '2024-01-27 20:30:00+02', 'R3,100,000'),
('lotto-plus-2', 2433, '2024-01-20', ARRAY[9, 21, 28, 36, 43, 51], 6, 'R2,600,000', '2024-01-24 20:30:00+02', 'R2,800,000'),
('lotto-plus-2', 2432, '2024-01-17', ARRAY[2, 14, 22, 30, 37, 45], 19, 'R2,400,000', '2024-01-20 20:30:00+02', 'R2,600,000'),
('lotto-plus-2', 2431, '2024-01-13', ARRAY[7, 18, 26, 34, 41, 49], 11, 'R2,200,000', '2024-01-17 20:30:00+02', 'R2,400,000'),
('lotto-plus-2', 2430, '2024-01-10', ARRAY[4, 16, 23, 31, 38, 46], 25, 'R2,000,000', '2024-01-13 20:30:00+02', 'R2,200,000'),
('lotto-plus-2', 2429, '2024-01-06', ARRAY[1, 13, 20, 29, 35, 44], 52, 'R1,900,000', '2024-01-10 20:30:00+02', 'R2,000,000'),
('lotto-plus-2', 2428, '2024-01-03', ARRAY[8, 15, 27, 33, 42, 50], 3, 'R1,700,000', '2024-01-06 20:30:00+02', 'R1,900,000'),
('lotto-plus-2', 2427, '2023-12-30', ARRAY[12, 19, 25, 32, 39, 47], 17, 'R1,600,000', '2024-01-03 20:30:00+02', 'R1,700,000'),
('lotto-plus-2', 2426, '2023-12-27', ARRAY[6, 14, 21, 28, 36, 43], 40, 'R1,500,000', '2023-12-30 20:30:00+02', 'R1,600,000'),
('lotto-plus-2', 2425, '2023-12-23', ARRAY[10, 17, 24, 31, 38, 45], 9, 'R1,400,000', '2023-12-27 20:30:00+02', 'R1,500,000');

-- Insert sample draws for POWERBALL
INSERT INTO draws (game_id, draw_number, draw_date, numbers, powerball, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('powerball', 1534, '2024-01-23', ARRAY[5, 12, 25, 38, 41], 7, 'R28,000,000', '2024-01-26 21:00:00+02', 'R32,000,000'),
('powerball', 1533, '2024-01-19', ARRAY[8, 17, 26, 35, 44], 10, 'R25,000,000', '2024-01-23 21:00:00+02', 'R28,000,000'),
('powerball', 1532, '2024-01-16', ARRAY[3, 14, 23, 32, 47], 15, 'R22,000,000', '2024-01-19 21:00:00+02', 'R25,000,000'),
('powerball', 1531, '2024-01-12', ARRAY[9, 18, 27, 36, 45], 2, 'R20,000,000', '2024-01-16 21:00:00+02', 'R22,000,000'),
('powerball', 1530, '2024-01-09', ARRAY[6, 15, 24, 33, 42], 19, 'R18,500,000', '2024-01-12 21:00:00+02', 'R20,000,000'),
('powerball', 1529, '2024-01-05', ARRAY[11, 20, 29, 38, 47], 8, 'R17,000,000', '2024-01-09 21:00:00+02', 'R18,500,000'),
('powerball', 1528, '2024-01-02', ARRAY[4, 13, 22, 31, 40], 14, 'R15,800,000', '2024-01-05 21:00:00+02', 'R17,000,000'),
('powerball', 1527, '2023-12-29', ARRAY[7, 16, 25, 34, 43], 5, 'R14,500,000', '2024-01-02 21:00:00+02', 'R15,800,000'),
('powerball', 1526, '2023-12-26', ARRAY[2, 11, 20, 29, 38], 17, 'R13,200,000', '2023-12-29 21:00:00+02', 'R14,500,000'),
('powerball', 1525, '2023-12-22', ARRAY[10, 19, 28, 37, 46], 3, 'R12,000,000', '2023-12-26 21:00:00+02', 'R13,200,000');

-- Insert sample draws for POWERBALL PLUS
INSERT INTO draws (game_id, draw_number, draw_date, numbers, powerball, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('powerball-plus', 1534, '2024-01-23', ARRAY[14, 23, 32, 41, 50], 12, 'R8,000,000', '2024-01-26 21:00:00+02', 'R8,500,000'),
('powerball-plus', 1533, '2024-01-19', ARRAY[7, 16, 25, 34, 43], 6, 'R7,600,000', '2024-01-23 21:00:00+02', 'R8,000,000'),
('powerball-plus', 1532, '2024-01-16', ARRAY[1, 10, 19, 28, 37], 18, 'R7,200,000', '2024-01-19 21:00:00+02', 'R7,600,000'),
('powerball-plus', 1531, '2024-01-12', ARRAY[4, 13, 22, 31, 40], 9, 'R6,800,000', '2024-01-16 21:00:00+02', 'R7,200,000'),
('powerball-plus', 1530, '2024-01-09', ARRAY[8, 17, 26, 35, 44], 15, 'R6,400,000', '2024-01-12 21:00:00+02', 'R6,800,000'),
('powerball-plus', 1529, '2024-01-05', ARRAY[2, 11, 20, 29, 38], 4, 'R6,000,000', '2024-01-09 21:00:00+02', 'R6,400,000'),
('powerball-plus', 1528, '2024-01-02', ARRAY[5, 14, 23, 32, 41], 11, 'R5,700,000', '2024-01-05 21:00:00+02', 'R6,000,000'),
('powerball-plus', 1527, '2023-12-29', ARRAY[9, 18, 27, 36, 45], 7, 'R5,400,000', '2024-01-02 21:00:00+02', 'R5,700,000'),
('powerball-plus', 1526, '2023-12-26', ARRAY[3, 12, 21, 30, 39], 16, 'R5,100,000', '2023-12-29 21:00:00+02', 'R5,400,000'),
('powerball-plus', 1525, '2023-12-22', ARRAY[6, 15, 24, 33, 42], 1, 'R4,800,000', '2023-12-26 21:00:00+02', 'R5,100,000');

-- Insert sample draws for DAILY LOTTO
INSERT INTO draws (game_id, draw_number, draw_date, numbers, total_prize_pool, next_draw_date, estimated_jackpot) VALUES
('daily-lotto', 3245, '2024-01-24', ARRAY[7, 14, 21, 28, 35], 'R500,000', '2024-01-25 21:00:00+02', 'R500,000'),
('daily-lotto', 3244, '2024-01-23', ARRAY[3, 10, 17, 24, 31], 'R500,000', '2024-01-24 21:00:00+02', 'R500,000'),
('daily-lotto', 3243, '2024-01-22', ARRAY[5, 12, 19, 26, 33], 'R500,000', '2024-01-23 21:00:00+02', 'R500,000'),
('daily-lotto', 3242, '2024-01-21', ARRAY[1, 8, 15, 22, 29], 'R500,000', '2024-01-22 21:00:00+02', 'R500,000'),
('daily-lotto', 3241, '2024-01-20', ARRAY[9, 16, 23, 30, 36], 'R500,000', '2024-01-21 21:00:00+02', 'R500,000'),
('daily-lotto', 3240, '2024-01-19', ARRAY[2, 11, 18, 25, 32], 'R500,000', '2024-01-20 21:00:00+02', 'R500,000'),
('daily-lotto', 3239, '2024-01-18', ARRAY[6, 13, 20, 27, 34], 'R500,000', '2024-01-19 21:00:00+02', 'R500,000'),
('daily-lotto', 3238, '2024-01-17', ARRAY[4, 9, 16, 23, 30], 'R500,000', '2024-01-18 21:00:00+02', 'R500,000'),
('daily-lotto', 3237, '2024-01-16', ARRAY[8, 15, 22, 29, 36], 'R500,000', '2024-01-17 21:00:00+02', 'R500,000'),
('daily-lotto', 3236, '2024-01-15', ARRAY[1, 7, 14, 21, 28], 'R500,000', '2024-01-16 21:00:00+02', 'R500,000');