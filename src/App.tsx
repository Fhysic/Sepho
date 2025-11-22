npm i @vercel/analytics
import { Analytics } from "@vercel/analytics/next"
}

import { Sparkles, Shield, Gift, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Claim {
  id: number;
  username: string;
  amount: number;
  time: string;
}

const mockClaims: Claim[] = [
  { id: 1, username: 'nosoyfabiana', amount: 50, time: '9:13:10 AM' },
  { id: 2, username: 'makeup_maven', amount: 75, time: '8:45:30 AM' },
  { id: 3, username: 'beauty_squad', amount: 100, time: '8:22:15 AM' },
  { id: 4, username: 'glam_vibes', amount: 50, time: '7:58:45 AM' },
  { id: 5, username: 'skincare_pro', amount: 75, time: '7:35:20 AM' },
];

function App() {
  const [currentClaimIndex, setCurrentClaimIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentClaimIndex((prev) => (prev + 1) % mockClaims.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentClaim = mockClaims[currentClaimIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-2xl mx-auto px-4 py-12 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Join 34K+ Reviewers
            </span>
          </div>
          <div className="relative w-40 h-40 mx-auto flex items-center justify-center mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-pink-500 to-pink-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="absolute inset-4 bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 rounded-full blur-xl opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <img
              src="https://i.imgur.com/xBsIkiO.png"
              alt="Sephora"
              className="w-32 h-32 object-contain relative z-10"
            />
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Earn Up to
            <span className="block bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
              $750 in Rewards
            </span>
          </h1>
          <p className="text-gray-400 text-center text-lg">
            Complete offers and get paid within 24 hours
          </p>
        </div>

        <a
          href="https://gloffers.org/aff_c?offer_id=163&aff_id=14721"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white py-4 px-6 rounded-full font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 mb-12 block text-center transform hover:scale-105 active:scale-95"
        >
          Apply Now
        </a>

        <div className="grid grid-cols-3 gap-4 mb-16">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 border border-gray-700 hover:border-pink-500 transition-colors">
            <Shield className="w-6 h-6 text-pink-500 mb-2" />
            <p className="text-xs text-gray-400">100% Safe</p>
          </div>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 border border-gray-700 hover:border-pink-500 transition-colors">
            <Zap className="w-6 h-6 text-pink-500 mb-2" />
            <p className="text-xs text-gray-400">Quick Payouts</p>
          </div>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 border border-gray-700 hover:border-pink-500 transition-colors">
            <Gift className="w-6 h-6 text-pink-500 mb-2" />
            <p className="text-xs text-gray-400">Free to Join</p>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-gray-300 text-lg tracking-widest mb-12 font-semibold">
            HOW IT WORKS
          </h2>

          <div className="flex justify-between gap-2 mb-8">
            {[
              { step: 1, title: 'Apply', desc: 'Submit your details' },
              { step: 2, title: 'Complete', desc: 'Finish 4-5 offers' },
              { step: 3, title: 'Confirm', desc: 'Get email reply' },
              { step: 4, title: 'Review', desc: 'Start testing' },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center flex-1">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl blur opacity-50"></div>
                  <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center border border-pink-500 relative">
                    <span className="text-xl font-bold text-pink-400">{item.step}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-1 text-sm">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-3xl p-8 mb-12 backdrop-blur">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                34K+
              </div>
              <p className="text-gray-400 text-sm">Active Reviewers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                620K+
              </div>
              <p className="text-gray-400 text-sm">Products Tested</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                100%
              </div>
              <p className="text-gray-400 text-sm">Free to Join</p>
            </div>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-pink-900/40 to-gray-900/40 border-2 border-pink-500/50 rounded-3xl p-8 backdrop-blur overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
          <h2 className="text-gray-200 font-semibold mb-6 text-center text-lg relative z-10">
            <Sparkles className="w-5 h-5 inline-block mr-2 text-pink-400" />
            Recent Claims
          </h2>
          <div className="relative h-24 flex items-center">
            <div
              key={currentClaim.id}
              className="absolute inset-0 bg-gradient-to-r from-pink-900/60 to-transparent border border-pink-500 rounded-2xl p-6 flex items-center justify-center animate-fade-in transition-all duration-500"
            >
              <p className="text-center">
                <span className="text-gray-400">[{currentClaim.time}]</span>{' '}
                <span className="font-semibold text-white">@{currentClaim.username}</span>{' '}
                just claimed a{' '}
                <span className="font-bold text-pink-300">${currentClaim.amount} Sephora Gift Card</span>!
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default App;
