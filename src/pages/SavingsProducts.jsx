import React, { useState } from 'react';

const savingsData = [
  {
    id: 'daily-saving',
    title: 'Daily Saving Account',
    type: 'Voluntary',
    interestRate: '7.36%',
    payoutCycle: 'Upon Loan Completion',
    shortDesc: 'Designed for shopkeepers and entrepreneurs to save small daily earnings effortlessly.',
    fullDesc:
      'Many members operate shops or small enterprises and earn daily, yet struggle to retain savings due to routine expenses. MLBSL enables members to save small amounts daily. Once the loan period completes, members receive a substantial lump sum with 7.36% interest to reinvest or fulfill specific goals.',
    highlights: [
      'Ideal for daily cash-flow businesses & shopkeepers',
      '7.36% annual interest on deposited amount',
      'Lump-sum withdrawal upon loan cycle completion',
    ],
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    id: 'child-saving',
    title: 'Child Saving',
    type: 'Goal-Based',
    interestRate: '7.36%',
    payoutCycle: 'At Age 16',
    shortDesc: 'Secure your child’s future with disciplined, fixed savings until they turn 16.',
    fullDesc:
      'An initiative for parents who are MLBSL members to build a financial foundation for their children. The child must be a minor at enrollment. A fixed amount is deposited regularly and remains locked until the child reaches 16 years of age, when the full balance plus 7.36% interest can be withdrawn.',
    highlights: [
      'For minor children of MLBSL members',
      '7.36% interest rate on accumulated balance',
      'One-time maturity withdrawal when the child turns 16',
    ],
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  {
    id: 'pension-saving',
    title: 'Pension Saving',
    type: 'Voluntary Long-Term',
    interestRate: '1.5x – 2x Return',
    payoutCycle: '10 or 15 Years',
    shortDesc: 'Long-term wealth creation offering 1.5x return in 10 years and 2x return in 15 years.',
    fullDesc:
      'A voluntary long-term plan requiring regular fixed deposits for major life milestones such as higher education, weddings, or retirement. Upon completing 10 years, members receive 1.5 times the total amount (principal + accrued bonus). Upon completing 15 years, members receive 2 times the total amount. Premature withdrawal returns the principal plus 50% of accrued interest.',
    highlights: [
      '10-Year Maturity: Receive 1.5x total amount',
      '15-Year Maturity: Receive 2.0x total amount',
      'Early exit: Principal + 50% of accrued interest',
    ],
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
  },
  {
    id: 'center-development',
    title: 'Center Development Fund (CDF)',
    type: 'Mandatory',
    interestRate: '7.50%',
    payoutCycle: 'Group Authority',
    shortDesc: 'Collective center fund built from attendance/rule fines for community & center welfare.',
    fullDesc:
      'A mandatory group-level fund maintained with a separate passbook. Fines collected for meeting absences or rule violations set by members are deposited into the CDF. Funds earn 7.50% interest and can be withdrawn under group authority to buy uniforms/dresses, build a center house, or fund community activities. Dropouts cannot claim this fund.',
    highlights: [
      'Highest interest rate at 7.50% on deposits',
      'Maintained via a dedicated Center Passbook',
      'Used for center infrastructure, uniforms & social work',
    ],
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    id: 'client-reserve',
    title: 'Client Reserve Saving',
    type: 'Reserve',
    interestRate: '7.36%',
    payoutCycle: 'Quarterly (Every 3 Months)',
    shortDesc: 'Steady reserve account earning quarterly interest payouts on your balance.',
    fullDesc:
      'A dedicated reserve savings facility designed to strengthen financial resilience for clients. Members earn a competitive 7.36% interest credited every 3 months (quarterly) on their maintained balance.',
    highlights: [
      '7.36% interest calculated & credited quarterly',
      'Builds a reliable financial safety cushion',
    ],
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  {
    id: 'personal-saving',
    title: 'Personal Saving',
    type: 'Voluntary',
    interestRate: '7.36%',
    payoutCycle: 'Quarterly (Every 3 Months)',
    shortDesc: 'Flexible voluntary savings with quarterly interest and on-demand withdrawal access.',
    fullDesc:
      'A flexible, voluntary savings account allowing members to deposit extra funds at their convenience while maintaining full liquidity. Members earn 7.36% interest every 3 months on their balance and can withdraw funds whenever needed.',
    highlights: [
      'Flexible deposits & anytime withdrawal access',
      '7.36% interest credited every 3 months',
      'Ideal for emergency funds and short-term needs',
    ],
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  },
  {
    id: 'group-saving',
    title: 'Group Saving',
    type: 'Mandatory',
    interestRate: '7.36%',
    payoutCycle: 'Quarterly (Every 3 Months)',
    shortDesc: 'Mandatory center-meeting deposits aimed at building long-term collective capital.',
    fullDesc:
      'A mandatory savings scheme where members deposit a specified amount during every center meeting. While the group may vote to increase the deposit amount over time, it cannot be decreased. It earns 7.36% interest quarterly and can only be withdrawn upon leaving membership.',
    highlights: [
      'Instills regular saving discipline at every meeting',
      '7.36% interest credited every 3 months',
      'Full capital payout upon exiting membership',
    ],
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
];

export default function SavingsProducts() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filters = ['All', 'Voluntary', 'Mandatory', 'Goal-Based', 'Reserve'];

  const filteredProducts = savingsData.filter((item) => {
    if (selectedFilter === 'All') return true;
    return item.type.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  return (
    <section className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wider uppercase mb-3">
            MLBSL Financial Services
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Saving Schemes & Deposit Accounts
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Empowering members with disciplined saving habits, competitive interest rates, and long-term financial security.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedFilter === filter
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between p-6"
            >
              <div>
                {/* Top Row: Type Badge & Interest Rate */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${product.badgeColor}`}
                  >
                    {product.type}
                  </span>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-emerald-700">
                      {product.interestRate}
                    </span>
                    <span className="block text-[11px] text-slate-400 uppercase font-medium">
                      Interest / Return
                    </span>
                  </div>
                </div>

                {/* Title & Short Description */}
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {product.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {product.shortDesc}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                  {product.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <svg
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Info & Action Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">Interest / Maturity</span>
                  <span className="text-xs font-semibold text-slate-700">{product.payoutCycle}</span>
                </div>
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 group"
                >
                  Read Details
                  <span className="transform group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Full Product Details */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <span
              className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-md border mb-3 ${selectedProduct.badgeColor}`}
            >
              {selectedProduct.type}
            </span>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              {selectedProduct.title}
            </h3>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100 my-4">
              <div>
                <span className="text-xs text-slate-500 block">Interest / Benefit</span>
                <span className="text-base font-bold text-emerald-700">
                  {selectedProduct.interestRate}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Payout / Maturity</span>
                <span className="text-sm font-semibold text-slate-800">
                  {selectedProduct.payoutCycle}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {selectedProduct.fullDesc}
            </p>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}