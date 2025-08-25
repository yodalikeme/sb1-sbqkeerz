import React from 'react';
import { PrizeDivision } from '../types/lottery';

interface PrizeBreakdownProps {
  divisions: PrizeDivision[];
  totalPrize: string;
}

export const PrizeBreakdown: React.FC<PrizeBreakdownProps> = ({ divisions, totalPrize }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-teal-800 mb-4">Prize Breakdown</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Division</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Match</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Winners</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prize Per Winner</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Prize</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {divisions.map((division) => (
              <tr key={division.division} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{division.division}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{division.match}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{division.winners.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{division.payout}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{division.totalPrize}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50">
              <td colSpan={4} className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Total Prize Pool</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-teal-600">{totalPrize}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};