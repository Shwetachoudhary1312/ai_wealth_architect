import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// FV of monthly annuity: FV = P * (((1+r)^n - 1) / r)
// P = monthly payment, r = monthly rate (annual/12), n = months
function futureValue(monthlySurplus, annualRatePercent, years) {
  const n = years * 12;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return monthlySurplus * n;
  return monthlySurplus * ((Math.pow(1 + r, n) - 1) / r);
}

function buildSeries(monthlySurplus, annualRatePercent, horizons) {
  const data = [];
  const maxYears = Math.max(...horizons);
  for (let y = 0; y <= maxYears; y++) {
    const point = { year: y };
    horizons.forEach((h) => {
      if (y <= h) {
        point[`${h}y`] = Math.round(futureValue(monthlySurplus, annualRatePercent, y));
      }
    });
    data.push(point);
  }
  return data;
}

const HORIZONS = [5, 10, 20];
const COLORS = { 5: '#800000', 10: '#891B3F', 20: '#5c0000' };

export default function Calculator() {
  const [monthlySurplus, setMonthlySurplus] = useState(10000);
  const [annualRate, setAnnualRate] = useState(10);

  const chartData = useMemo(
    () => buildSeries(monthlySurplus, annualRate, HORIZONS),
    [monthlySurplus, annualRate]
  );

  const milestones = useMemo(
    () =>
      HORIZONS.map((y) => ({
        label: `${y} years`,
        value: futureValue(monthlySurplus, annualRate, y),
      })),
    [monthlySurplus, annualRate]
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-white to-burgundy/5">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Compounding Calculator</h1>
          <p className="text-slate-600 mt-1">
            See how your monthly surplus can grow over 5, 10, and 20 years
          </p>
        </header>

        {/* Inputs */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Monthly surplus (₹)
              </label>
              <input
                type="number"
                min={1000}
                step={1000}
                value={monthlySurplus}
                onChange={(e) => setMonthlySurplus(Number(e.target.value) || 1000)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Expected annual return (%)
              </label>
              <input
                type="number"
                min={1}
                max={20}
                step={0.5}
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value) || 1)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
              />
            </div>
          </div>
        </div>

        {/* Milestone cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {milestones.map((m) => (
            <div
              key={m.label}
              className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm"
            >
              <p className="text-slate-500 text-sm">{m.label}</p>
              <p className="text-xl font-bold text-burgundy mt-1">
                ₹{(m.value / 1_00_000).toFixed(2)} L
              </p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Growth over time</h2>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  tickFormatter={(v) => `₹${(v / 1_00_000).toFixed(0)}L`}
                />
                <Tooltip
                  formatter={(value, name) => [`₹${(value / 1_00_000).toFixed(2)} L`, name]}
                  labelFormatter={(y) => `${y} years`}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Legend />
                {HORIZONS.map((h) => (
                  <Line
                    key={h}
                    type="monotone"
                    dataKey={`${h}y`}
                    name={`${h} years`}
                    stroke={COLORS[h]}
                    strokeWidth={2}
                    dot={false}
                  />
                ))}
                {HORIZONS.map((h) => (
                  <ReferenceLine
                    key={`ref-${h}`}
                    x={h}
                    stroke={COLORS[h]}
                    strokeDasharray="4 4"
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-slate-500 text-sm mt-4">
            Assumes monthly investment of ₹{monthlySurplus.toLocaleString('en-IN')} at {annualRate}% p.a. returns. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </div>
  );
}
