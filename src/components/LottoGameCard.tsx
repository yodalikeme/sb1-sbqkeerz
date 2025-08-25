import React from 'react';
import { Calendar, Clock, Gift } from 'lucide-react';
import { LottoGame } from '../types/lottery';
import { CountdownTimer } from './CountdownTimer';
import { getGameConfig } from '../config/gameConfig';
import { Link } from 'react-router-dom';

interface LottoGameCardProps {
  game: LottoGame;
  showCountdown?: boolean;
}

export const LottoGameCard: React.FC<LottoGameCardProps> = ({ game, showCountdown = true }) => {
  const config = getGameConfig(game.id);

  if (!config) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <img 
            src={config.logo} 
            alt={game.name} 
            className="h-8 sm:h-12 object-contain"
          />
          <div className="flex items-center text-gray-600 text-sm sm:text-base">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{new Date(game.drawDate).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 justify-center">
          {game.numbers.map((number, index) => (
            <div 
              key={index} 
              className={`w-8 h-8 sm:w-10 sm:h-10 ${config.numberColor} text-white rounded-full flex items-center justify-center text-base sm:text-lg font-bold`}
            >
              {number}
            </div>
          ))}
          {(game.bonusNumber || game.powerball) && (
            <div className={`w-8 h-8 sm:w-10 sm:h-10 ${config.bonusColor} text-white rounded-full flex items-center justify-center text-base sm:text-lg font-bold`}>
              {game.bonusNumber || game.powerball}
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg space-y-3 sm:space-y-4">
          {showCountdown && (
            <>
              <div className="flex items-center justify-between text-sm sm:text-base">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-teal-600" />
                  <span className="text-teal-600 font-medium">Next Draw In:</span>
                </div>
                <div className="flex items-center">
                  <Gift className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-teal-600" />
                  <span className="font-semibold text-teal-600">{config.estimatedJackpot}</span>
                </div>
              </div>
              <CountdownTimer targetDate={config.nextDrawDate} />
            </>
          )}
          
          <Link 
            to={`/games/${game.id}`}
            className="block w-full bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded transition duration-200 text-sm font-medium text-center"
          >
            View Results & Prize Breakdown
          </Link>
        </div>
      </div>
    </div>
  );
}