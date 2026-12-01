import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiDollarSign,
  FiGlobe,
  FiSearch,
  FiTrendingUp,
  FiX,
} from 'react-icons/fi'
import { Navlinks } from '../../constants/Navlinks'
import baseRatesData from '../../constants/baseRatesData'

const utilitySearchItems = [
  ...Navlinks.map(({ label, path }) => ({ label, path, category: 'Page' })),
  { label: 'EMI Calculator', path: 'emi', category: 'Tool' },
  { label: 'Interest / Base Rates', path: 'rates', category: 'Rates' },
]

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
]

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    maximumFractionDigits: 0,
  }).format(value)

function UtilityBar() {
  const [activeModal, setActiveModal] = useState(null)
  const [loanAmount, setLoanAmount] = useState('500000')
  const [annualRate, setAnnualRate] = useState('12')
  const [loanYears, setLoanYears] = useState('5')
  const [searchQuery, setSearchQuery] = useState('')
  const [language, setLanguage] = useState(() => {
    try {
      return window.localStorage.getItem('mlbsl-language') || 'en'
    } catch {
      return 'en'
    }
  })
  const searchInputRef = useRef(null)

  useEffect(() => {
    if (!activeModal) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (activeModal === 'search') searchInputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveModal(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeModal])

  const matchingResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return utilitySearchItems.slice(0, 5)
    return utilitySearchItems
      .filter((item) => item.label.toLowerCase().includes(query))
      .slice(0, 7)
  }, [searchQuery])

  const amount = Number(loanAmount)
  const monthlyRate = Number(annualRate) / 1200
  const months = Number(loanYears) * 12
  const emi =
    amount > 0 && months > 0 && monthlyRate >= 0
      ? monthlyRate === 0
        ? amount / months
        : (amount * monthlyRate * (1 + monthlyRate) ** months) /
          ((1 + monthlyRate) ** months - 1)
      : 0
  const validLoan = Number.isFinite(emi) && emi > 0
  const recentRates = baseRatesData.slice(0, 5)

  const chooseLanguage = (code) => {
    setLanguage(code)
    try {
      window.localStorage.setItem('mlbsl-language', code)
    } catch {
      // The selected language remains active for this visit if storage is unavailable.
    }
    setActiveModal(null)
  }

  const openResult = (item) => {
    if (item.path === 'emi' || item.path === 'rates') {
      setActiveModal(item.path)
      return
    }
    setActiveModal(null)
  }

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) setActiveModal(null)
  }

  return (
    <>
      <div className="bg-emerald-950 text-white">
        <div className="mx-auto flex min-h-10 max-w-[1440px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="hidden items-center gap-2 text-[11px] font-medium text-emerald-100 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            Financial services for every community
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveModal('emi')}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-emerald-50 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
            >
              <FiDollarSign className="h-3.5 w-3.5" aria-hidden="true" />
              <span>EMI Calculator</span>
            </button>
            <span className="h-4 w-px bg-emerald-800" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setActiveModal('rates')}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-emerald-50 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
            >
              <FiTrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interest / Base Rates</span>
            </button>
            <span className="hidden h-4 w-px bg-emerald-800 sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setActiveModal('language')}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-emerald-50 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
              aria-label={`Change language, current language ${languages.find((item) => item.code === language)?.name}`}
            >
              <FiGlobe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'ne' ? 'नेपाली' : 'English'}</span>
            </button>
            <span className="hidden h-4 w-px bg-emerald-800 sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setActiveModal('search')}
              aria-label="Search website"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-emerald-50 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
            >
              <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={closeOnBackdrop}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="utility-modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <header className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  Mahuli Microfinance
                </p>
                <h2 id="utility-modal-title" className="mt-1 text-xl font-extrabold text-slate-900">
                  {activeModal === 'emi' && 'EMI Calculator'}
                  {activeModal === 'rates' && 'Interest / Base Rates'}
                  {activeModal === 'language' && 'Choose your language'}
                  {activeModal === 'search' && 'Search the website'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {activeModal === 'emi' && (
              <div className="p-5 sm:p-6">
                <p className="mb-5 text-sm leading-6 text-slate-500">
                  Estimate your monthly loan installment. Actual terms may vary by product.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                    Loan amount (NPR)
                    <input
                      type="number"
                      min="1"
                      step="1000"
                      value={loanAmount}
                      onChange={(event) => setLoanAmount(event.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Annual interest (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={annualRate}
                      onChange={(event) => setAnnualRate(event.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Loan term (years)
                    <input
                      type="number"
                      min="1"
                      max="40"
                      step="1"
                      value={loanYears}
                      onChange={(event) => setLoanYears(event.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </label>
                </div>
                <div className="mt-5 rounded-xl bg-emerald-50 p-4">
                  {validLoan ? (
                    <>
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                        Estimated monthly installment
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-emerald-950">
                        {formatCurrency(emi)}
                      </p>
                      <p className="mt-2 text-xs text-emerald-800">
                        Total repayment {formatCurrency(emi * months)} · Interest{' '}
                        {formatCurrency(emi * months - amount)}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm font-medium text-rose-700">
                      Enter a valid loan amount and term to calculate your EMI.
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeModal === 'rates' && (
              <div className="p-5 sm:p-6">
                <p className="mb-4 text-sm leading-6 text-slate-500">
                  Recent entries from the institution&apos;s base rate directory.
                </p>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <div className="grid grid-cols-[1fr_auto] gap-3 bg-slate-50 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <span>Period</span>
                    <span>Rate</span>
                  </div>
                  {recentRates.map((rate, index) => (
                    <div
                      key={`${rate.fy}-${rate.month}`}
                      className={`grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 text-sm ${
                        index < recentRates.length - 1 ? 'border-b border-slate-100' : ''
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-slate-800">{rate.month}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{rate.fy}</p>
                      </div>
                      <span className="font-extrabold text-emerald-800">{rate.rate}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/bashrate"
                  onClick={() => setActiveModal(null)}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition-colors hover:text-emerald-950"
                >
                  Browse all base rates <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            )}

            {activeModal === 'language' && (
              <div className="space-y-3 p-5 sm:p-6">
                <p className="mb-4 text-sm leading-6 text-slate-500">
                  Select your preferred language.
                </p>
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => chooseLanguage(item.code)}
                    aria-pressed={language === item.code}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-colors ${
                      language === item.code
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>
                      <span className="block font-bold text-slate-900">{item.nativeName}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{item.name}</span>
                    </span>
                    <span
                      className={`h-4 w-4 rounded-full border-2 ${
                        language === item.code
                          ? 'border-emerald-600 bg-emerald-600 ring-2 ring-emerald-100'
                          : 'border-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
                <p className="pt-1 text-xs text-slate-400">
                  Your preference is saved on this device.
                </p>
              </div>
            )}

            {activeModal === 'search' && (
              <div className="p-5 sm:p-6">
                <label htmlFor="utility-search" className="sr-only">
                  Search pages and services
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100">
                  <FiSearch className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    id="utility-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search pages, services, rates..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <p className="mb-2 mt-5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {searchQuery.trim() ? 'Search results' : 'Quick links'}
                </p>
                <div className="max-h-64 overflow-y-auto">
                  {matchingResults.length ? (
                    matchingResults.map((item) => (
                      <div
                        key={`${item.category}-${item.label}`}
                        className="flex items-center justify-between border-b border-slate-100 last:border-0"
                      >
                        {item.path === 'emi' || item.path === 'rates' ? (
                          <button
                            type="button"
                            onClick={() => openResult(item)}
                            className="flex w-full items-center justify-between py-3 text-left"
                          >
                            <span className="font-semibold text-slate-800">{item.label}</span>
                            <span className="text-xs text-slate-400">{item.category}</span>
                          </button>
                        ) : (
                          <Link
                            to={item.path}
                            onClick={() => setActiveModal(null)}
                            className="flex w-full items-center justify-between py-3"
                          >
                            <span className="font-semibold text-slate-800">{item.label}</span>
                            <span className="text-xs text-slate-400">{item.category}</span>
                          </Link>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-sm text-slate-500">
                      No matching pages or services found.
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  )
}

export default UtilityBar
