import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { riskProfile, onboardingComplete } = useApp();

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 bg-gradient-to-br from-slate-50 via-white to-burgundy/5">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          AI Wealth Coach
        </h1>
        <p className="text-slate-600 mb-8">
          Your prototype for smarter savings and investing. Take the risk quiz, chat with the coach, and explore the compounding calculator.
        </p>
        {onboardingComplete && riskProfile && (
          <p className="text-burgundy font-medium mb-6">
            Your profile: {riskProfile}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/onboarding"
            className="px-6 py-3 rounded-xl bg-burgundy text-white font-medium hover:bg-burgundy-dark transition-colors"
          >
            {onboardingComplete ? 'Retake quiz' : 'Start onboarding'}
          </Link>
          <Link
            to="/chat"
            className="px-6 py-3 rounded-xl border-2 border-burgundy text-burgundy font-medium hover:bg-burgundy/5 transition-colors"
          >
            Open chat
          </Link>
          <Link
            to="/calculator"
            className="px-6 py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-medium hover:border-burgundy/50 hover:text-burgundy transition-colors"
          >
            Compounding calculator
          </Link>
        </div>
      </div>
    </div>
  );
}
