import { DrawResult } from '../types/lottery';

export const drawResults: Record<string, DrawResult[]> = {
  'lotto': [
    {
      drawNumber: 2424,
      drawDate: '2024-03-20',
      numbers: [7, 13, 21, 29, 36, 42],
      bonusNumber: 48,
      totalPrize: 'R15,000,000',
      divisions: [
        { division: 1, match: 'Match 6', winners: 1, payout: 'R7,500,000', totalPrize: 'R7,500,000' },
        { division: 2, match: 'Match 5 + Bonus', winners: 3, payout: 'R139,645', totalPrize: 'R418,935' },
        { division: 3, match: 'Match 5', winners: 75, payout: 'R5,123', totalPrize: 'R384,225' },
        { division: 4, match: 'Match 4 + Bonus', winners: 156, payout: 'R2,456', totalPrize: 'R383,136' },
        { division: 5, match: 'Match 4', winners: 3245, payout: 'R156', totalPrize: 'R506,220' },
        { division: 6, match: 'Match 3 + Bonus', winners: 4521, payout: 'R123', totalPrize: 'R556,083' },
        { division: 7, match: 'Match 3', winners: 62458, payout: 'R50', totalPrize: 'R3,122,900' },
      ]
    },
    // Add more historical draws for demonstration
    {
      drawNumber: 2423,
      drawDate: '2024-03-16',
      numbers: [3, 15, 22, 31, 38, 45],
      bonusNumber: 12,
      totalPrize: 'R12,500,000',
      divisions: [
        { division: 1, match: 'Match 6', winners: 0, payout: 'R0', totalPrize: 'R0' },
        { division: 2, match: 'Match 5 + Bonus', winners: 2, payout: 'R154,325', totalPrize: 'R308,650' },
        { division: 3, match: 'Match 5', winners: 85, payout: 'R4,856', totalPrize: 'R412,760' },
        { division: 4, match: 'Match 4 + Bonus', winners: 178, payout: 'R2,123', totalPrize: 'R377,894' },
        { division: 5, match: 'Match 4', winners: 3567, payout: 'R145', totalPrize: 'R517,215' },
        { division: 6, match: 'Match 3 + Bonus', winners: 4789, payout: 'R115', totalPrize: 'R550,735' },
        { division: 7, match: 'Match 3', winners: 65789, payout: 'R45', totalPrize: 'R2,960,505' },
      ]
    }
  ],
  'powerball': [
    {
      drawNumber: 1524,
      drawDate: '2024-03-19',
      numbers: [5, 12, 25, 38, 41],
      powerball: 7,
      totalPrize: 'R28,000,000',
      divisions: [
        { division: 1, match: 'Match 5 + Powerball', winners: 0, payout: 'R0', totalPrize: 'R0' },
        { division: 2, match: 'Match 5', winners: 2, payout: 'R308,454', totalPrize: 'R616,908' },
        { division: 3, match: 'Match 4 + Powerball', winners: 15, payout: 'R24,562', totalPrize: 'R368,430' },
        { division: 4, match: 'Match 4', winners: 345, payout: 'R1,123', totalPrize: 'R387,435' },
        { division: 5, match: 'Match 3 + Powerball', winners: 785, payout: 'R523', totalPrize: 'R410,555' },
        { division: 6, match: 'Match 3', winners: 15678, payout: 'R23', totalPrize: 'R360,594' },
        { division: 7, match: 'Match 2 + Powerball', winners: 12546, payout: 'R15', totalPrize: 'R188,190' },
        { division: 8, match: 'Match 1 + Powerball', winners: 65478, payout: 'R10', totalPrize: 'R654,780' },
        { division: 9, match: 'Match Powerball', winners: 98745, payout: 'R5', totalPrize: 'R493,725' },
      ]
    },
    // Add more historical draws for demonstration
    {
      drawNumber: 1523,
      drawDate: '2024-03-15',
      numbers: [8, 17, 26, 35, 44],
      powerball: 10,
      totalPrize: 'R25,000,000',
      divisions: [
        { division: 1, match: 'Match 5 + Powerball', winners: 1, payout: 'R15,000,000', totalPrize: 'R15,000,000' },
        { division: 2, match: 'Match 5', winners: 3, payout: 'R285,654', totalPrize: 'R856,962' },
        { division: 3, match: 'Match 4 + Powerball', winners: 18, payout: 'R22,456', totalPrize: 'R404,208' },
        { division: 4, match: 'Match 4', winners: 378, payout: 'R1,056', totalPrize: 'R399,168' },
        { division: 5, match: 'Match 3 + Powerball', winners: 856, payout: 'R498', totalPrize: 'R426,288' },
        { division: 6, match: 'Match 3', winners: 16789, payout: 'R22', totalPrize: 'R369,358' },
        { division: 7, match: 'Match 2 + Powerball', winners: 13567, payout: 'R15', totalPrize: 'R203,505' },
        { division: 8, match: 'Match 1 + Powerball', winners: 68954, payout: 'R10', totalPrize: 'R689,540' },
        { division: 9, match: 'Match Powerball', winners: 102456, payout: 'R5', totalPrize: 'R512,280' },
      ]
    }
  ]
};