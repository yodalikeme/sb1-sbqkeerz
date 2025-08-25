import { GameConfig } from '../../types/lottery';

export const lottoPlus2Config: GameConfig = {
  id: 'lotto-plus-2',
  name: 'LOTTO PLUS 2',
  logo: 'https://content.nationallottery.co.za/images/siteImg/icons/game_lottoplus2.png',
  drawDays: ['Wednesday', 'Saturday'],
  drawTime: '20:30',
  nextDrawDate: '2024-03-23 20:30:00',
  estimatedJackpot: 'R2.8 Million',
  numberColor: 'bg-[#662D91]',
  bonusColor: 'bg-[#EC008C]',
  backgroundColor: 'bg-purple-600',
  
  // Game mechanics
  totalBalls: 6,
  ballRange: { min: 1, max: 52 },
  hasBonusBall: false,
  bonusBallRange: { min: 1, max: 52 },
  bonusBallName: 'Bonus Ball',
  
  // Prize structure
  divisions: [
    { match: 'Match 6', description: '6 numbers' },
    { match: 'Match 5 + Bonus', description: '5 numbers + bonus ball' },
    { match: 'Match 5', description: '5 numbers' },
    { match: 'Match 4 + Bonus', description: '4 numbers + bonus ball' },
    { match: 'Match 4', description: '4 numbers' },
    { match: 'Match 3 + Bonus', description: '3 numbers + bonus ball' },
    { match: 'Match 3', description: '3 numbers' }
  ]
};