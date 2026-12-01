import { useEffect, useState } from 'react'
import { FiBell, FiCalendar, FiClock, FiX } from 'react-icons/fi'
import './NoticeTickerBar.css'

const tickerNotices = [
  {
    category: 'Public Notice',
    title: 'Important public notices from Mahuli Laghubitta',
    detail:
      'Read the latest public notices and announcements from Mahuli Laghubitta Bittiya Sanstha Ltd. Open the Notification Center to browse the full notice archive.',
  },
  {
    category: 'Financial Updates',
    title: 'Financial statements and institutional updates',
    detail:
      'Financial statements and institutional updates are shared through the official Notification Center. Visit the notice archive for the complete details.',
  },
  {
    category: 'Careers',
    title: 'Career and examination announcements',
    detail:
      'Career opportunities, examination schedules, and results are published as official notices. Open the Notification Center to view available announcements.',
  },
]

const dateFormatter = new Intl.DateTimeFormat('en-NP', {
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kathmandu',
})

const timeFormatter = new Intl.DateTimeFormat('en-NP', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h12',
  timeZone: 'Asia/Kathmandu',
})

function NoticeTickerBar({ notices = tickerNotices }) {
  const [now, setNow] = useState(() => new Date())
  const [selectedNotice, setSelectedNotice] = useState(null)

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  useEffect(() => {
    if (!selectedNotice) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedNotice(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedNotice])

  const openNotificationCenter = () => {
    setSelectedNotice(null)
    window.dispatchEvent(new Event('open-notification-center'))
  }

  const renderNotice = (notice, copyIndex) => (
    <button
      key={`${copyIndex}-${notice.title}`}
      type="button"
      tabIndex={copyIndex === 0 ? undefined : -1}
      onClick={() => setSelectedNotice(notice)}
      className="notice-ticker__item"
    >
      <span className="notice-ticker__category">{notice.category}</span>
      <span>{notice.title}</span>
      <span className="notice-ticker__separator" aria-hidden="true">
        •
      </span>
    </button>
  )

  return (
    <>
      <section
        className="notice-ticker"
        aria-label="Latest notices and Nepal time"
      >
        <div className="notice-ticker__status">
          <span className="notice-ticker__live">
            <span className="notice-ticker__live-dot" aria-hidden="true" />
            LIVE
          </span>
          <span className="notice-ticker__label">
            <FiBell aria-hidden="true" />
            Notice Board
          </span>
        </div>

        <div className="notice-ticker__viewport">
          <div className="notice-ticker__track">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className="notice-ticker__group"
                aria-hidden={copyIndex === 1}
              >
                {notices.map((notice) => renderNotice(notice, copyIndex))}
              </div>
            ))}
          </div>
        </div>

        <div className="notice-ticker__clock" aria-live="off">
          <div className="notice-ticker__date">
            <FiCalendar aria-hidden="true" />
            <time dateTime={now.toISOString()}>{dateFormatter.format(now)}</time>
          </div>
          <div className="notice-ticker__time">
            <FiClock aria-hidden="true" />
            <time dateTime={now.toISOString()}>{timeFormatter.format(now)}</time>
            <span>NPT</span>
          </div>
        </div>
      </section>

      {selectedNotice && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedNotice(null)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="ticker-notice-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <header className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  {selectedNotice.category}
                </p>
                <h2
                  id="ticker-notice-title"
                  className="mt-1 text-xl font-extrabold text-slate-900"
                >
                  {selectedNotice.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label="Close notice details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-5 sm:p-6">
              <p className="text-sm leading-7 text-slate-600">{selectedNotice.detail}</p>
              <button
                type="button"
                onClick={openNotificationCenter}
                className="mt-5 inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
              >
                Open Notification Center
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default NoticeTickerBar
