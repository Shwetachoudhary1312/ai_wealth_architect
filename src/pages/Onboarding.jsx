import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const STEPS = [
  {
    id: 1,
    title: 'Investment horizon',
    question: 'When do you plan to need this money?',
    options: [
      { label: 'Within 1–2 years', value: 'short', risk: 'conservative' },
      { label: '3–7 years', value: 'medium', risk: 'balanced' },
      { label: '8+ years', value: 'long', risk: 'aggressive' },
    ],
  },
  {
    id: 2,
    title: 'Volatility comfort',
    question: 'How would you react if your portfolio dropped 15% in a year?',
    options: [
      { label: 'I’d be very uncomfortable', value: 'low', risk: 'conservative' },
      { label: 'I can tolerate some swings', value: 'medium', risk: 'balanced' },
      { label: 'I’m okay with short-term volatility', value: 'high', risk: 'aggressive' },
    ],
  },
  {
    id: 3,
    title: 'Primary goal',
    question: 'What matters most to you?',
    options: [
      { label: 'Capital preservation & steady returns', value: 'preserve', risk: 'conservative' },
      { label: 'Balance of growth and stability', value: 'balance', risk: 'balanced' },
      { label: 'Maximising long-term growth', value: 'growth', risk: 'aggressive' },
    ],
  },
];

function getProfileFromAnswers(answers) {
  const risks = answers.map((a) => a?.risk).filter(Boolean);
  const conservative = risks.filter((r) => r === 'conservative').length;
  const aggressive = risks.filter((r) => r === 'aggressive').length;
  if (aggressive >= 2) return 'Aggressive';
  if (conservative >= 2) return 'Conservative';
  return 'Balanced';
}

export default function Onboarding() {
  const navigate = useNavigate();
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});

  const current = STEPS.find((s) => s.id === step);
  const selected = current ? answers[current.id] : null;
  const isLast = step === STEPS.length;

  const handleSelect = (opt) => {
    setAnswers((prev) => ({ ...prev, [step]: opt }));
  };

  const handleNext = () => {
    if (isLast) {
      const profile = getProfileFromAnswers(
        STEPS.map((s) => answers[s.id])
      );
      completeOnboarding(profile);
      navigate('/chat', { replace: true });
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-burgundy/5 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s.id <= step ? 'bg-burgundy' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-burgundy/5 border border-slate-100 p-8">
          <p className="text-burgundy font-semibold text-sm uppercase tracking-wider mb-2">
            Step {step} of 3
          </p>
          <h2 className="text-xl font-bold text-slate-900 mb-1">{current?.title}</h2>
          <p className="text-slate-600 mb-6">{current?.question}</p>

          <div className="space-y-3">
            {current?.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelect(opt)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                  selected?.value === opt.value
                    ? 'border-burgundy bg-burgundy/5 text-burgundy'
                    : 'border-slate-200 hover:border-burgundy/50 text-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-medium"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              disabled={!selected}
              className="flex-1 py-2.5 rounded-xl bg-burgundy text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-burgundy-dark transition-colors"
            >
              {isLast ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          AI Wealth Coach · Find your risk profile
        </p>
      </div>
    </div>
  );
}
