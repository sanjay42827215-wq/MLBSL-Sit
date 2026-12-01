import NoticeTickerBar from '../components/updates/NoticeTickerBar'
import UtilityBar from '../components/Navbar/UtilityBar'

function NoticeTickerShowcase() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
            Component Showcase
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Notice &amp; Live Clock Ticker Bar
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Live Nepal time, continuously scrolling announcements, and clickable notice details.
            Hover or keyboard-focus the ticker to pause its motion.
          </p>
        </div>

        <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h2 className="font-bold text-slate-900">Standalone</h2>
            <p className="mt-1 text-xs text-slate-500">
              Use the ticker independently anywhere in the site.
            </p>
          </div>
          <NoticeTickerBar />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h2 className="font-bold text-slate-900">Stacked with the MLBSL green header bar</h2>
            <p className="mt-1 text-xs text-slate-500">
              The ticker sits directly beneath the existing green utility header.
            </p>
          </div>
          <div className="overflow-hidden rounded-b-2xl">
            <UtilityBar />
            <NoticeTickerBar />
          </div>
        </section>
      </div>
    </main>
  )
}

export default NoticeTickerShowcase
