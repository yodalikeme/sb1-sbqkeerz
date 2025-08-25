export interface LottoGame {
  id: string;
  name: string;
  numbers: number[];
  bonusNumber?: number;
  powerball?: number;
  drawDate: string;
  nextDrawDate: string;
  estimatedJackpot: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface BallRange {
  min: number;
  max: number;
}

export interface PrizeDivision {
  division?: number;
  match: string;
  description: string;
  winners?: number;
  payout?: string;
  totalPrize?: string;
}

export interface GameConfig {
  id: string;
  name: string;
  logo: string;
  drawDays: string[];
  drawTime: string;
  nextDrawDate: string;
  estimatedJackpot: string;
  backgroundColor: string;
  numberColor: string;
  bonusColor: string;
  
  // Game mechanics
  totalBalls: number;
  ballRange: BallRange | null;
  hasBonusBall: boolean;
  bonusBallRange: BallRange | null;
  bonusBallName: string | null;
  
  // Prize structure
  divisions: PrizeDivision[];
}

export interface DrawResult {
  drawNumber: number;
  drawDate: string;
  numbers: number[];
  bonusNumber?: number;
  powerball?: number;
  totalPrize: string;
  divisions: PrizeDivision[];
}