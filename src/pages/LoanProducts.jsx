import React, { useState, useMemo } from 'react';

const LOAN_PRODUCTS = [
  {
    id: 'general-loan',
    title: 'General Loan',
    category: 'Business & Income',
    badge: 'Core Product',
    hasCollateralOption: true,
    withoutCollateralMax: 'NRs. 700,000',
    withCollateralMax: 'NRs. 300,000 – 700,000',
    tenureWithoutCollateral: '1 to 6 Years',
    tenureWithCollateral: '1 to 7 Years',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'The foundational loan product designed exclusively to support income-generating activities of members with flexible repayment terms.',
    eligibility: [
      'Active membership in a Mahuli Laghubitta center.',
      'Funds must be utilized strictly for income-generating activities.',
    ],
    highlights: [
      'Flexible tenure up to 6 years (without collateral) or 7 years (with collateral).',
      'Covers both collateral-free and collateral-backed financing.',
    ],
    defaultAmount: 200000,
    maxNumericAmount: 700000,
    defaultTenureYears: 2,
  },
  {
    id: 'micro-enterprise',
    title: 'Micro Enterprise Loan',
    category: 'Business & Income',
    badge: 'High Limit',
    hasCollateralOption: true,
    withoutCollateralMax: 'NRs. 700,000',
    withCollateralMax: 'NRs. 300,000 – 1,500,000',
    tenureWithoutCollateral: '1 to 6 Years',
    tenureWithCollateral: '1 to 10 Years',
    serviceCharge: '1.30% (Exempt for Green Card)',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Designed to help members expand an existing business or establish a new enterprise when a General Loan alone is insufficient.',
    eligibility: [
      'Members establishing a new enterprise or scaling an existing business.',
      'Best Entrepreneur Members awarded a Green Card receive loan discounts and 0% processing fee.',
    ],
    highlights: [
      'Highest collateralized limit up to NRs. 15,00,000 with up to 10 years tenure.',
      'Green Card holders enjoy fee exemptions and rate discounts.',
    ],
    defaultAmount: 500000,
    maxNumericAmount: 1500000,
    defaultTenureYears: 3,
  },
  {
    id: 'best-member',
    title: 'Best Member Loan',
    category: 'Special & Reward',
    badge: 'Green Card Exclusive',
    hasCollateralOption: true,
    withoutCollateralMax: 'Up to NRs. 700,000',
    withCollateralMax: 'Up to NRs. 700,000',
    tenureWithoutCollateral: '1 to 6 Years',
    tenureWithCollateral: '1 to 7 Years',
    serviceCharge: 'Exempt (0% for Green Card)',
    interestRate: 'Base + Premium up to 3% (Discounted)',
    summary:
      'An exclusive reward facility for disciplined members who have maintained an excellent track record and responsible loan utilization.',
    eligibility: [
      'Completed at least 4 years of continuous membership.',
      'Properly utilized previous loans for their stated purpose.',
      'Selected as a Best Member (Green Card holder) at center or branch level.',
    ],
    highlights: [
      'Complete exemption from loan processing fees.',
      'Special interest discounts and priority facility access.',
    ],
    defaultAmount: 400000,
    maxNumericAmount: 700000,
    defaultTenureYears: 3,
  },
  {
    id: 'education-loan',
    title: 'Education Loan',
    category: 'Personal & Family',
    badge: 'Higher Studies',
    hasCollateralOption: true,
    withoutCollateralMax: 'Up to NRs. 700,000',
    withCollateralMax: 'NRs. 300,000 – 700,000',
    tenureWithoutCollateral: '1 to 6 Years',
    tenureWithCollateral: '1 to 7 Years',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Supports members’ sons and daughters in pursuing higher education, university attendance, and academic degrees.',
    eligibility: [
      'Completed at least 2 years of MLBSL membership.',
      'Utilized the General Loan at least twice with regular EMI repayments.',
      'Disciplined member with a clean repayment history.',
    ],
    highlights: [
      'Covers university tuition and higher academic degree expenses.',
      'Available both with and without collateral up to NRs. 700,000.',
    ],
    defaultAmount: 300000,
    maxNumericAmount: 700000,
    defaultTenureYears: 4,
  },
  {
    id: 'foreign-employment',
    title: 'Foreign Employment Loan',
    category: 'Personal & Family',
    badge: 'Overseas Visa',
    hasCollateralOption: true,
    withoutCollateralMax: 'Up to NRs. 300,000',
    withCollateralMax: 'NRs. 300,000 – 700,000',
    tenureWithoutCollateral: '1 to 6 Years',
    tenureWithCollateral: '1 to 7 Years',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Covers overseas employment processing expenses for certified visa holders and immediate family members (husband, son, or daughter).',
    eligibility: [
      'Applicant (member, husband, son, or daughter) must hold a certified foreign employment visa.',
      'Valid documentation of overseas employment processing.',
    ],
    highlights: [
      'Up to NRs. 300,000 without collateral; up to NRs. 700,000 with collateral.',
      'Long repayment window of up to 6–7 years.',
    ],
    defaultAmount: 250000,
    maxNumericAmount: 700000,
    defaultTenureYears: 2,
  },
  {
    id: 'housing-loan',
    title: 'Housing Loan',
    category: 'Personal & Family',
    badge: 'Home & Construction',
    hasCollateralOption: true,
    withoutCollateralMax: 'Up to NRs. 300,000',
    withCollateralMax: 'NRs. 300,000 – 700,000',
    tenureWithoutCollateral: '1 to 3 Years',
    tenureWithCollateral: '1 to 7 Years',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Provides financial assistance to members who wish to purchase a home or construct residential housing.',
    eligibility: [
      'Submission of required property/construction documents specified by MLBSL.',
      'Good standing within the microfinance center.',
    ],
    highlights: [
      'Up to 3 years tenure without collateral; up to 7 years with collateral.',
      'Supports both new house construction and property purchase.',
    ],
    defaultAmount: 300000,
    maxNumericAmount: 700000,
    defaultTenureYears: 3,
  },
  {
    id: 'alternative-energy',
    title: 'Alternative Energy Loan',
    category: 'Green & Clean Energy',
    badge: 'Eco-Friendly',
    hasCollateralOption: false,
    withoutCollateralMax: 'Up to NRs. 300,000',
    withCollateralMax: 'Not Required',
    tenureWithoutCollateral: '3 Years (Fixed)',
    tenureWithCollateral: 'N/A',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Promotes sustainable energy adoption through solar systems, improved cookstoves, biogas plants, and renewable energy solutions.',
    eligibility: [
      'Available to members installing solar systems, biogas plants, or improved cookstoves.',
    ],
    highlights: [
      '100% collateral-free up to NRs. 300,000.',
      'Fixed 3-year structured repayment plan.',
    ],
    defaultAmount: 150000,
    maxNumericAmount: 300000,
    defaultTenureYears: 3,
  },
  {
    id: 'sanitation-toilet',
    title: 'Sanitation & Toilet Loan',
    category: 'Green & Clean Energy',
    badge: 'Clean Environment',
    hasCollateralOption: false,
    withoutCollateralMax: 'Up to NRs. 100,000',
    withCollateralMax: 'Not Required',
    tenureWithoutCollateral: '1 Year Only',
    tenureWithCollateral: 'N/A',
    serviceCharge: '1.30%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Supports members in constructing toilets and sanitation facilities to foster healthier, cleaner communities.',
    eligibility: [
      'Members constructing household toilets or sanitation infrastructure.',
    ],
    highlights: [
      'Up to NRs. 100,000 without any collateral.',
      'Quick 1-year repayment cycle.',
    ],
    defaultAmount: 60000,
    maxNumericAmount: 100000,
    defaultTenureYears: 1,
  },
  {
    id: 'seasonal-loan',
    title: 'Seasonal Loan',
    category: 'Short-Term & Relief',
    badge: 'Short-Term',
    hasCollateralOption: false,
    withoutCollateralMax: 'Up to NRs. 100,000',
    withCollateralMax: 'Not Required',
    tenureWithoutCollateral: '1 Year Only',
    tenureWithCollateral: 'N/A',
    serviceCharge: '1.30% (at disbursement)',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Short-term working capital or seasonal liquidity provided to disciplined members based on center quality and repayment track record.',
    eligibility: [
      'Must have taken a General Loan previously.',
      'Successfully completed at least 3 regular EMI payments on time.',
    ],
    highlights: [
      'Fast approval for members with proven EMI discipline.',
      '1-year short-term repayment structure.',
    ],
    defaultAmount: 80000,
    maxNumericAmount: 100000,
    defaultTenureYears: 1,
  },
  {
    id: 'emergency-loan',
    title: 'Emergency Loan',
    category: 'Short-Term & Relief',
    badge: 'Quick Disbursal',
    hasCollateralOption: false,
    withoutCollateralMax: 'Up to NRs. 50,000',
    withCollateralMax: 'Not Required',
    tenureWithoutCollateral: 'Short-Term',
    tenureWithCollateral: 'N/A',
    serviceCharge: '1.00%',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Immediate financial relief during urgent situations, verified transparently at the Center level. Accessible up to twice per year.',
    eligibility: [
      'Clients with a good repayment record (up to 2 times per year).',
      'Application submitted at Center level and verified by Center Manager and Group Members.',
    ],
    highlights: [
      'Reduced 1% loan service charge.',
      'Community-verified rapid approval at the Center level.',
    ],
    defaultAmount: 30000,
    maxNumericAmount: 50000,
    defaultTenureYears: 1,
  },
  {
    id: 'disaster-support',
    title: 'Disaster Support Loan',
    category: 'Short-Term & Relief',
    badge: 'Relief Support',
    hasCollateralOption: false,
    withoutCollateralMax: 'Up to NRs. 20,000',
    withCollateralMax: 'Not Required',
    tenureWithoutCollateral: '1 Year',
    tenureWithCollateral: 'N/A',
    serviceCharge: 'Relief Terms',
    interestRate: 'Base + Premium up to 3%',
    summary:
      'Immediate relief financing for members affected by natural disasters (floods, earthquakes, landslides, storms) to support recovery.',
    eligibility: [
      'Members directly affected by verified natural disasters or geological events.',
    ],
    highlights: [
      'Immediate relief assistance up to NRs. 20,000.',
      'Flexible 1-year recovery repayment terms.',
    ],
    defaultAmount: 20000,
    maxNumericAmount: 20000,
    defaultTenureYears: 1,
  },
];

const CATEGORIES = [
  'All Products',
  'Business & Income',
  'Personal & Family',
  'Green & Clean Energy',
  'Short-Term & Relief',
  'Special & Reward',
];

export default function LoanProducts() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [collateralFilter, setCollateralFilter] = useState('all'); // 'all' | 'collateral-free' | 'collateral-backed'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLoan, setActiveLoan] = useState(null);

  // Interactive EMI estimator states inside modal
  const [calcAmount, setCalcAmount] = useState(100000);
  const [calcYears, setCalcYears] = useState(2);
  const [calcRate, setCalcRate] = useState(14.5);

  const openModal = (loan) => {
    setActiveLoan(loan);
    setCalcAmount(loan.defaultAmount);
    setCalcYears(loan.defaultTenureYears);
    setCalcRate(14.5);
  };

  const filteredLoans = useMemo(() => {
    return LOAN_PRODUCTS.filter((loan) => {
      const matchesCategory =
        selectedCategory === 'All Products' || loan.category === selectedCategory;

      const matchesCollateral =
        collateralFilter === 'all' ||
        (collateralFilter === 'collateral-free' && loan.withoutCollateralMax !== 'N/A') ||
        (collateralFilter === 'collateral-backed' && loan.hasCollateralOption);

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        loan.title.toLowerCase().includes(q) ||
        loan.summary.toLowerCase().includes(q) ||
        loan.category.toLowerCase().includes(q);

      return matchesCategory && matchesCollateral && matchesSearch;
    });
  }, [selectedCategory, collateralFilter, searchQuery]);

  // Monthly EMI Calculation
  const emiStats = useMemo(() => {
    const monthlyRate = calcRate / 12 / 100;
    const months = calcYears * 12;
    if (monthlyRate === 0) {
      return { emi: calcAmount / months, totalPayable: calcAmount, totalInterest: 0 };
    }
    const emi =
      (calcAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - calcAmount;
    return {
      emi: Math.round(emi),
      totalPayable: Math.round(totalPayable),
      totalInterest: Math.round(totalInterest),
    };
  }, [calcAmount, calcYears, calcRate]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Hero Header */}
      <header className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 text-white py-14 px-4 sm:px-6 lg:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/40 text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Mahuli Laghubitta Bittiya Sanstha Ltd. (MLBSL)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Member Loan Products &amp; Credit Facilities
          </h1>
          <p className="max-w-3xl text-emerald-100 text-base sm:text-lg leading-relaxed">
            Empowering members with accessible credit for entrepreneurship, housing, education,
            clean energy, foreign employment, and emergency relief—with transparent terms and
            Green Card privileges.
          </p>

          {/* Key Institutional Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-emerald-700/60">
            <div>
              <p className="text-emerald-300 text-xs uppercase font-semibold">Loan Portfolio</p>
              <p className="text-xl sm:text-2xl font-bold mt-0.5">11 Tailored Schemes</p>
            </div>
            <div>
              <p className="text-emerald-300 text-xs uppercase font-semibold">Max Credit Limit</p>
              <p className="text-xl sm:text-2xl font-bold mt-0.5">Up to NRs. 15 Lakh</p>
            </div>
            <div>
              <p className="text-emerald-300 text-xs uppercase font-semibold">Interest Structure</p>
              <p className="text-xl sm:text-2xl font-bold mt-0.5">Base + Up to 3%</p>
            </div>
            <div>
              <p className="text-emerald-300 text-xs uppercase font-semibold">Green Card Perk</p>
              <p className="text-xl sm:text-2xl font-bold mt-0.5">0% Processing Fee</p>
            </div>
          </div>
        </div>
      </header>

      {/* Filter & Search Toolbar */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <svg
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35M16.65 10.825a5.825 5.825 0 11-11.65 0 5.825 5.825 0 0111.65 0z"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search loan by name, purpose, or keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
              />
            </div>

            {/* Collateral Toggle */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start lg:self-auto">
              {[
                { id: 'all', label: 'All Options' },
                { id: 'collateral-free', label: 'Without Collateral' },
                { id: 'collateral-backed', label: 'With Collateral' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCollateralFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                    collateralFilter === tab.id
                      ? 'bg-white text-emerald-800 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-slate-100 pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900">{filteredLoans.length}</span>{' '}
            loan {filteredLoans.length === 1 ? 'facility' : 'facilities'}
          </p>
          {(selectedCategory !== 'All Products' ||
            collateralFilter !== 'all' ||
            searchQuery !== '') && (
            <button
              onClick={() => {
                setSelectedCategory('All Products');
                setCollateralFilter('all');
                setSearchQuery('');
              }}
              className="text-sm text-emerald-700 hover:text-emerald-800 font-medium underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Loan Cards Grid */}
        {filteredLoans.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-lg font-semibold text-slate-800">No matching loan products found</p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search term or switching the category filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLoans.map((loan) => (
              <article
                key={loan.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {loan.category}
                      </span>
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          loan.badge.includes('Green Card')
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {loan.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {loan.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {loan.summary}
                    </p>
                  </div>

                  {/* Key Metrics Box */}
                  <div className="px-6 py-4 bg-slate-50/80 border-y border-slate-100 space-y-2.5 text-sm">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-slate-500">Without Collateral:</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {loan.withoutCollateralMax}
                      </span>
                    </div>

                    {loan.hasCollateralOption && (
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-slate-500">With Collateral:</span>
                        <span className="font-semibold text-emerald-800 text-right">
                          {loan.withCollateralMax}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-start gap-2">
                      <span className="text-slate-500">Loan Tenure:</span>
                      <span className="font-medium text-slate-800 text-right">
                        {loan.hasCollateralOption
                          ? `${loan.tenureWithoutCollateral} (No Col.) / ${loan.tenureWithCollateral} (Col.)`
                          : loan.tenureWithoutCollateral}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-2 pt-1 border-t border-slate-200/70">
                      <span className="text-slate-500">Service Charge:</span>
                      <span className="font-semibold text-slate-800">{loan.serviceCharge}</span>
                    </div>

                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-500">Interest Rate:</span>
                      <span className="font-medium text-slate-700">{loan.interestRate}</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="p-5 bg-white flex items-center justify-between gap-3">
                  <button
                    onClick={() => openModal(loan)}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>View Eligibility &amp; EMI</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Green Card Recognition Banner */}
        <section className="mt-12 bg-gradient-to-r from-amber-50 to-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-200/70 px-3 py-1 rounded-full mb-2">
              <span>MLBSL Green Card Privilege</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Best Entrepreneur &amp; Best Member Recognition
            </h3>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              Every fiscal year, Mahuli Laghubitta recognizes top-performing entrepreneurs and
              disciplined members with a <strong>Green Card</strong>—granting special interest
              discounts and <strong>100% exemption from loan processing fees</strong>.
            </p>
          </div>
          <div className="shrink-0 bg-white px-5 py-4 rounded-xl border border-emerald-100 shadow-sm text-sm">
            <p className="text-slate-500 text-xs uppercase font-semibold">Green Card Benefits</p>
            <ul className="mt-1.5 space-y-1 font-medium text-slate-800">
              <li>✓ Zero Processing / Service Fee</li>
              <li>✓ Interest Rate Discounts</li>
              <li>✓ Up to NRs. 700,000 Best Member Loan</li>
            </ul>
          </div>
        </section>
      </main>

      {/* Details & EMI Calculator Modal */}
      {activeLoan && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveLoan(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-emerald-900 text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-300 font-semibold">
                  {activeLoan.category}
                </span>
                <h3 className="text-2xl font-bold mt-0.5">{activeLoan.title}</h3>
              </div>
              <button
                onClick={() => setActiveLoan(null)}
                className="text-emerald-200 hover:text-white p-1 rounded-lg transition"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <p className="text-slate-600 text-sm leading-relaxed">{activeLoan.summary}</p>

              {/* Key Terms Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs text-slate-500">Without Collateral Limit</p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {activeLoan.withoutCollateralMax}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs text-slate-500">With Collateral Limit</p>
                  <p className="font-bold text-emerald-800 mt-0.5">
                    {activeLoan.withCollateralMax}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs text-slate-500">Service Charge &amp; Rate</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {activeLoan.serviceCharge} • {activeLoan.interestRate}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-xs text-slate-500">Repayment Tenure</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {activeLoan.hasCollateralOption
                      ? `${activeLoan.tenureWithoutCollateral} / ${activeLoan.tenureWithCollateral}`
                      : activeLoan.tenureWithoutCollateral}
                  </p>
                </div>
              </div>

              {/* Eligibility & Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Eligibility Criteria</h4>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {activeLoan.eligibility.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Key Highlights</h4>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {activeLoan.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick EMI Estimator */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-emerald-950">Quick Monthly EMI Estimator</h4>
                  <span className="text-xs text-emerald-700 font-medium">Indicative only</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Amount (NRs.)
                    </label>
                    <input
                      type="number"
                      min={5000}
                      max={activeLoan.maxNumericAmount}
                      step={5000}
                      value={calcAmount}
                      onChange={(e) => setCalcAmount(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Tenure (Years)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={calcYears}
                      onChange={(e) => setCalcYears(Math.max(1, Math.min(10, Number(e.target.value))))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Est. Annual Rate (%)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={25}
                      step={0.25}
                      value={calcRate}
                      onChange={(e) => setCalcRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-emerald-200/80 text-center">
                  <div>
                    <p className="text-xs text-slate-500">Est. Monthly EMI</p>
                    <p className="text-base sm:text-lg font-bold text-emerald-800">
                      NRs. {emiStats.emi.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Total Interest</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">
                      NRs. {emiStats.totalInterest.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Total Repayment</p>
                    <p className="text-base sm:text-lg font-semibold text-slate-800">
                      NRs. {emiStats.totalPayable.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={() => setActiveLoan(null)}
                className="px-5 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition"
              >
                Close
              </button>
              <a
                href="#apply-branch"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLoan(null);
                }}
                className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition"
              >
                Inquire at Nearest Branch
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}