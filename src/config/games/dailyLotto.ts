import { GameConfig } from '../../types/lottery';

export const dailyLottoConfig: GameConfig = {
  id: 'daily-lotto',
  name: 'DAILY LOTTO',
  logo: 'https://content.nationallottery.co.za/images/siteImg/icons/game_dailylotto.png',
  drawDays: ['Every day'],
  drawTime: '21:00',
  nextDrawDate: '2024-03-22 21:00:00',
  estimatedJackpot: 'R500,000',
  numberColor: 'bg-[#00A79D]',
  bonusColor: 'bg-[#00A79D]',
  backgroundColor: 'bg-teal-600',
  
  // Game mechanics
  totalBalls: 5,
  ballRange: { min: 1, max: 36 },
  hasBonusBall: false,
  bonusBallRange: null,
  bonusBallName: null,
  
  // Prize structure
  divisions: [
    { match: 'Match 5', description: '5 numbers' },
    { match: 'Match 4', description: '4 numbers' },
    { match: 'Match 3', description: '3 numbers' },
    { match: 'Match 2', description: '2 numbers' }
  ]
};