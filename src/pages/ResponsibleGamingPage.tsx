import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Shield, AlertTriangle, Heart, Phone, ExternalLink, HelpCircle } from 'lucide-react';

export const ResponsibleGamingPage: React.FC = () => {
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Responsible Gaming', path: '/responsible-gaming' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Responsible Gaming</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to promoting responsible gaming and helping players make informed decisions about lottery participation.
          </p>
        </div>

        {/* Emergency Help */}
        <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
          <div className="flex items-start">
            <Phone className="h-6 w-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">Need Help Now?</h3>
              <p className="text-red-700 mb-3">
                If you or someone you know has a gambling problem, help is available 24/7:
              </p>
              <div className="space-y-2">
                <p className="text-red-700 font-semibold">
                  📞 National Responsible Gambling Programme: <a href="tel:0800006008" className="underline">0800 006 008</a>
                </p>
                <p className="text-red-700 font-semibold">
                  📞 SADAG (Depression & Anxiety): <a href="tel:0800567567" className="underline">0800 567 567</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Understanding the Odds */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <HelpCircle className="h-8 w-8 text-teal-600 mr-3" />
              <h2 className="text-2xl font-bold text-teal-800">Understanding the Odds</h2>
            </div>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                It's important to understand that lottery games are games of chance with very low odds of winning. Here are the facts:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">LOTTO Jackpot</h4>
                  <p className="text-gray-600 text-sm">Odds: 1 in 20,358,520</p>
                  <p className="text-gray-600 text-sm">That's less than 0.000005% chance</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">POWERBALL Jackpot</h4>
                  <p className="text-gray-600 text-sm">Odds: 1 in 24,435,180</p>
                  <p className="text-gray-600 text-sm">That's less than 0.000004% chance</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <strong>Remember:</strong> You are more likely to be struck by lightning than win the lottery jackpot. Play for entertainment, not as an investment strategy.
              </p>
            </div>
          </section>

          {/* Warning Signs */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <AlertTriangle className="h-8 w-8 text-orange-600 mr-3" />
              <h2 className="text-2xl font-bold text-teal-800">Warning Signs of Problem Gambling</h2>
            </div>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Watch out for these warning signs in yourself or others:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Financial Signs</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Spending more money than you can afford</li>
                    <li>Borrowing money to buy lottery tickets</li>
                    <li>Hiding lottery purchases from family</li>
                    <li>Neglecting bills to buy tickets</li>
                    <li>Chasing losses with bigger bets</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Behavioral Signs</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Thinking about lottery constantly</li>
                    <li>Feeling anxious when not playing</li>
                    <li>Lying about gambling activities</li>
                    <li>Neglecting work or family responsibilities</li>
                    <li>Unable to stop despite wanting to</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Healthy Gaming Guidelines */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-teal-800">Healthy Gaming Guidelines</h2>
            </div>
            <div className="prose prose-gray max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-lg p-6">
                  <h4 className="font-semibold text-green-800 mb-3">✅ Do This</h4>
                  <ul className="list-disc list-inside text-green-700 space-y-2">
                    <li>Set a strict budget and stick to it</li>
                    <li>Only play with money you can afford to lose</li>
                    <li>View lottery as entertainment, not investment</li>
                    <li>Take regular breaks from playing</li>
                    <li>Keep track of your spending</li>
                    <li>Play with friends or family for fun</li>
                  </ul>
                </div>
                <div className="bg-red-50 rounded-lg p-6">
                  <h4 className="font-semibold text-red-800 mb-3">❌ Don't Do This</h4>
                  <ul className="list-disc list-inside text-red-700 space-y-2">
                    <li>Don't borrow money to play</li>
                    <li>Don't chase losses</li>
                    <li>Don't play when upset or stressed</li>
                    <li>Don't hide your playing from others</li>
                    <li>Don't expect to win</li>
                    <li>Don't play to solve financial problems</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Self-Assessment Tool */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-teal-800 mb-6">Self-Assessment Questions</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Answer these questions honestly to assess your gambling habits:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <ol className="list-decimal list-inside text-gray-700 space-y-3">
                  <li>Do you spend more on lottery tickets than you planned?</li>
                  <li>Do you feel the need to bet more money to get the same excitement?</li>
                  <li>Have you tried to cut back on lottery playing but couldn't?</li>
                  <li>Do you feel restless or irritable when trying to stop?</li>
                  <li>Do you play lottery to escape problems or feelings?</li>
                  <li>Do you lie to family about your lottery spending?</li>
                  <li>Have you borrowed money to fund lottery playing?</li>
                  <li>Has lottery playing caused problems in your relationships?</li>
                </ol>
                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                  <p className="text-yellow-800 font-semibold">
                    If you answered "yes" to 3 or more questions, consider seeking help from a professional counselor or calling the helpline numbers above.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Resources and Support */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-teal-800 mb-6">Resources and Support</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">National Organizations</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <ExternalLink className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800">National Responsible Gambling Programme</p>
                      <p className="text-sm text-gray-600">24/7 Helpline: 0800 006 008</p>
                      <p className="text-sm text-gray-600">Website: responsiblegambling.co.za</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <ExternalLink className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800">SADAG (South African Depression and Anxiety Group)</p>
                      <p className="text-sm text-gray-600">Helpline: 0800 567 567</p>
                      <p className="text-sm text-gray-600">Website: sadag.org</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Online Resources</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <ExternalLink className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800">Gamblers Anonymous South Africa</p>
                      <p className="text-sm text-gray-600">Support groups and meetings</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <ExternalLink className="h-5 w-5 text-teal-600 mr-2 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800">National Gambling Board</p>
                      <p className="text-sm text-gray-600">Regulatory information and resources</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* For Family and Friends */}
          <section className="bg-blue-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-6">For Family and Friends</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-blue-700 leading-relaxed mb-4">
                If someone you care about has a gambling problem:
              </p>
              <ul className="list-disc list-inside text-blue-700 space-y-2 mb-4">
                <li>Don't judge or blame them</li>
                <li>Encourage them to seek professional help</li>
                <li>Don't lend them money or pay their debts</li>
                <li>Take care of your own emotional well-being</li>
                <li>Consider family counseling or support groups</li>
              </ul>
              <p className="text-blue-700 leading-relaxed">
                Remember: You can't force someone to stop gambling, but you can offer support and encourage them to get help.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};