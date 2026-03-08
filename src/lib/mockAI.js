/**
 * Mock AI responses for the Wealth Coach chat.
 * Matches common question patterns (case-insensitive, keyword-based).
 */

const RESPONSES = [
  {
    keywords: ['mutual fund', 'fd', 'fixed deposit', 'vs', 'difference', 'compare'],
    response: `**Mutual Fund vs FD – quick comparison**

• **Fixed Deposit (FD)**  
  Safe, predictable returns (currently ~6–7% p.a.). No market risk. Best for short-term goals (1–3 years) and capital preservation.

• **Mutual Funds (equity)**  
  Market-linked, potential for higher returns over 5+ years but with volatility. Best for long-term goals like retirement or wealth creation.

**Rule of thumb:** Use FD for emergency fund and near-term goals. Use equity mutual funds (e.g. index or diversified equity) for goals that are 5+ years away. For a **Balanced** approach, many investors keep 60–70% in equity funds and the rest in debt/FD.`,
  },
  {
    keywords: ['sip', 'systematic', 'lump sum', 'invest'],
    response: `**SIP vs lump sum**

• **SIP (Systematic Investment Plan)**  
  You invest a fixed amount every month. It reduces the impact of market timing and builds discipline. Great when you have a steady surplus (e.g. monthly salary).

• **Lump sum**  
  You invest a large amount at once. Historically, lump sum has often done slightly better in the long run *if* you have the capital and the stomach for volatility.

**Practical tip:** If you have a big amount today, consider spreading it over 6–12 months (e.g. via a few lump sums or a larger SIP) to average out entry levels. For most salaried investors, SIP is the go-to.`,
  },
  {
    keywords: ['tax', 'elss', '80c', 'save tax'],
    response: `**Tax-saving options (e.g. under 80C)**

• **ELSS (Equity Linked Savings Scheme)**  
  Mutual fund that gives 80C deduction (up to ₹1.5 lakh) and has a 3-year lock-in. Equity-oriented, so potential for higher growth and risk.

• **PPF, NSC, etc.**  
  Debt-based, fixed returns, longer lock-in. Lower risk, lower return.

**If you’re under 50 and have a long horizon:** ELSS can double as tax saving + long-term wealth building. If you’re conservative or need the money in 3–5 years, PPF or similar might suit better.`,
  },
  {
    keywords: ['emergency', 'fund', 'how much', 'save'],
    response: `**Emergency fund – how much?**

Aim for **3–6 months of essential expenses** (rent, EMI, groceries, utilities, insurance) in a liquid or near-liquid form.

• Keep it in a **savings account** or **liquid fund** – easy to withdraw.  
• Don’t chase returns here; focus on safety and access.  
• If your income is irregular or you’re the sole earner, lean toward 6 months.

Once the emergency fund is in place, you can focus on investing the rest for goals.`,
  },
  {
    keywords: ['risk', 'conservative', 'balanced', 'aggressive'],
    response: `**Risk profiles in brief**

• **Conservative** – Prefer safety and stable returns. More in FDs, debt funds, PPF.  
• **Balanced** – Mix of equity and debt (e.g. 40–60% equity).  
• **Aggressive** – Comfortable with volatility; higher allocation to equity for long-term growth.

Your suggested profile from the onboarding is used to tailor recommendations. You can always adjust as your goals or comfort change.`,
  },
  {
    keywords: ['retirement', 'nps', 'pf', 'corpus'],
    response: `**Retirement planning – basics**

• **NPS** – Tax benefits (80C + extra 50K), low cost, partial withdrawal rules. Good long-term retirement bucket.  
• **EPF/PPF** – Tax-free, safe, part of many salaried plans.  
• **Mutual funds (equity)** – For growth beyond PF/NPS; use for horizon of 10+ years.

**Simple approach:** Maximise employer PF, add NPS if you want extra tax benefit, and invest additional surplus in a mix of equity and debt according to your risk profile. Start as early as you can – compounding does the heavy lifting.`,
  },
  {
    keywords: ['hello', 'hi', 'hey', 'start'],
    response: `Hi! I’m your AI Wealth Coach. You can ask me about **mutual funds vs FD**, **SIP vs lump sum**, **tax saving (ELSS/80C)**, **emergency fund**, **risk profiles**, or **retirement (NPS, PF)**. What would you like to know?`,
  },
];

const FALLBACK = `I’m your AI Wealth Coach. Right now I can best help with:
• **Mutual Fund vs FD** – when to use which  
• **SIP vs lump sum** – how to invest  
• **Tax saving** – ELSS, 80C  
• **Emergency fund** – how much to keep  
• **Risk profiles** – conservative, balanced, aggressive  
• **Retirement** – NPS, PF, building a corpus  

Try asking one of these, or rephrase your question with these topics in mind.`;

function normalize(text) {
  return (text || '').toLowerCase().trim();
}

export function getMockAIResponse(userMessage) {
  const normalized = normalize(userMessage);
  if (!normalized) return 'Please type a question so I can help.';

  for (const { keywords, response } of RESPONSES) {
    const match = keywords.some((k) => normalized.includes(k));
    if (match) return response;
  }

  return FALLBACK;
}
