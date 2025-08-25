import React from 'react';
import { GameConfig } from '../types/lottery';

interface GameNumberInputProps {
  config: GameConfig;
  numbers: number[];
  bonusNumber: number | null;
  onNumberChange: (index: number, value: number) => void;
  onBonusChange: (value: number | null) => void;
}

export const GameNumberInput: React.FC<GameNumberInputProps> = ({
  config,
  numbers,
  bonusNumber,
  onNumberChange,
  onBonusChange
}) => {
  const handleNumberClick = (number: number) => {
    const currentIndex = numbers.indexOf(number);
    
    if (currentIndex !== -1) {
      // Number is already selected, remove it
      onNumberChange(currentIndex, 0);
    } else {
      // Number is not selected, add it to first available slot
      const emptyIndex = numbers.findIndex(n => n === 0);
      if (emptyIndex !== -1) {
        onNumberChange(emptyIndex, number);
      }
    }
  };

  const handleBonusClick = (number: number) => {
    if (bonusNumber === number) {
      onBonusChange(null);
    } else {
      onBonusChange(number);
    }
  };

  const isNumberSelected = (number: number) => numbers.includes(number);
  const isBonusSelected = (number: number) => bonusNumber === number;
  const canSelectMoreNumbers = numbers.filter(n => n !== 0).length < config.totalBalls;

  if (!config.ballRange) return null;

  const mainNumbers = [];
  for (let i = config.ballRange.min; i <= config.ballRange.max; i++) {
    mainNumbers.push(i);
  }

  const bonusNumbers = [];
  if (config.bonusBallRange) {
    for (let i = config.bonusBallRange.min; i <= config.bonusBallRange.max; i++) {
      bonusNumbers.push(i);
    }
  }

  return (
    <>
      {/* Selected Numbers Display */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Selected Numbers ({numbers.filter(n => n !== 0).length}/{config.totalBalls})
        </label>
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg min-h-[60px] items-center">
          {numbers.map((number, index) => (
            <div
              key={index}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-2 ${
                number === 0
                  ? 'border-dashed border-gray-300 text-gray-400'
                  : `${config.numberColor} text-white border-transparent`
              }`}
            >
              {number === 0 ? (index + 1) : number}
            </div>
          ))}
          {config.hasBonusBall && (
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-2 ml-4 ${
                bonusNumber === null
                  ? 'border-dashed border-gray-300 text-gray-400'
                  : `${config.bonusColor} text-white border-transparent`
              }`}
            >
              {bonusNumber === null ? 'B' : bonusNumber}
            </div>
          )}
        </div>
      </div>

      {/* Main Numbers Grid */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select {config.totalBalls} numbers from {config.ballRange.min} to {config.ballRange.max}
        </label>
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 p-4 bg-gray-50 rounded-lg">
          {mainNumbers.map((number) => {
            const selected = isNumberSelected(number);
            const disabled = !selected && !canSelectMoreNumbers;
            
            return (
              <button
                key={number}
                type="button"
                onClick={() => handleNumberClick(number)}
                disabled={disabled}
                className={`w-10 h-10 rounded-full text-sm font-bold transition-all duration-200 ${
                  selected
                    ? `${config.numberColor} text-white shadow-lg transform scale-105`
                    : disabled
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-teal-500 hover:bg-teal-50'
                }`}
              >
                {number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bonus Ball Grid - Only for games with bonus balls */}
      {config.hasBonusBall && config.bonusBallRange && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select {config.bonusBallName} from {config.bonusBallRange.min} to {config.bonusBallRange.max}
          </label>
          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2 p-4 bg-gray-50 rounded-lg">
            {bonusNumbers.map((number) => {
              const selected = isBonusSelected(number);
              
              return (
                <button
                  key={number}
                  type="button"
                  onClick={() => handleBonusClick(number)}
                  className={`w-10 h-10 rounded-full text-sm font-bold transition-all duration-200 ${
                    selected
                      ? `${config.bonusColor} text-white shadow-lg transform scale-105`
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-500 hover:bg-orange-50'
                  }`}
                >
                  {number}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};