import { GameConfig } from '../../types/lottery';

export const powerballConfig: GameConfig = {
  id: 'powerball',
  name: 'POWERBALL',
  logo: 'https://content.nationallottery.co.za/images/siteImg/icons/game_powerball.png',
  drawDays: ['Tuesday', 'Friday'],
  drawTime: '21:00',
  nextDrawDate: '2024-03-22 21:00:00',
  estimatedJackpot: 'R28 Million',
  numberColor: 'bg-[#FBB03B]',
  bonusColor: 'bg-[#ED1C24]',
  backgroundColor: 'bg-yellow-600',
  
  // Game mechanics
  totalBalls: 5,
  ballRange: { min: 1, max: 50 },
  hasBonusBall: true,
  bonusBallRange: { min: 1, max: 20 },
  bonusBallName: 'Powerball',
  
  // Prize structure
  divisions: [
    { match: 'Match 5 + Powerball', description: '5 numbers + powerball' },
    { match: 'Match 5', description: '5 numbers' },
    { match: 'Match 4 + Powerball', description: '4 numbers + powerball' },
    { match: 'Match 4', description: '4 numbers' },
    { match: 'Match 3 + Powerball', description: '3 numbers + powerball' },
    { match: 'Match 3', description: '3 numbers' },
    { match: 'Match 2 + Powerball', description: '2 numbers + powerball' },
    { match: 'Match 1 + Powerball', description: '1 number + powerball' },
    { match: 'Match Powerball', description: 'powerball only' }
  ]
};