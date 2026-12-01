import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiMaximize2, FiX } from 'react-icons/fi'

const noticeTypes = [
  ['महत्त्वपूर्ण सूचना', 'महत्त्वपूर्ण सार्वजनिक सूचना'],
  ['वित्तीय विवरण', 'त्रैमासिक वित्तीय विवरण'],
  ['परीक्षा नतिजा', 'प्रतियोगिता परीक्षाको नतिजा'],
  ['सभा सूचना', 'साधारण सभा सम्बन्धी सूचना'],
  ['प्रशिक्षण', 'तालिम तथा कार्यशाला सूचना'],
  ['शाखा सूचना', 'शाखा कार्यालयको सार्वजनिक सूचना'],
]

const createNoticeImage = (id, badge) => {
  const palettes = [
    ['#064e3b', '#10b981'],
    ['#1e3a8a', '#60a5fa'],
    ['#78350f', '#f59e0b'],
    ['#581c87', '#c084fc'],
  ]
  const [dark, light] = palettes[(id - 1) % palettes.length]
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
      <rect width="960" height="540" fill="#f8fafc"/>
      <rect width="960" height="130" fill="${dark}"/>
      <circle cx="835" cy="65" r="38" fill="${light}" opacity=".9"/>
      <rect x="55" y="178" width="850" height="300" rx="24" fill="white" stroke="#dbe3ea" stroke-width="3"/>
      <rect x="55" y="178" width="14" height="300" rx="7" fill="${light}"/>
      <text x="105" y="235" fill="${dark}" font-family="Arial" font-size="30" font-weight="700">${badge}</text>
      <text x="105" y="320" fill="#0f172a" font-family="Arial" font-size="42" font-weight="800">सूचना नं. ${String(id).padStart(2, '0')}</text>
      <text x="105" y="375" fill="#475569" font-family="Arial" font-size="28">महुली लघुवित्त वित्तीय संस्था लि.</text>
      <text x="105" y="430" fill="#64748b" font-family="Arial" font-size="22">Public Notice Image</text>
    </svg>`

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const notices = Array.from({ length: 35 }, (_, index) => {
  const id = index + 1
  const [badge, title] = noticeTypes[index % noticeTypes.length]

  return {
    id,
    badge,
    date: `२०८१ कार्तिक ${String(20 - (index % 20)).padStart(2, '0')}`,
    title: id === 1 ? 'General Notices' : title,
    description:
      'यस सूचनामा संस्थासँग सम्बन्धित अद्यावधिक विवरण, मितिहरू तथा आवश्यक निर्देशनहरूको जानकारी राखिएको छ। विस्तृत विवरणको लागि आधिकारिक सूचना हेर्नुहोस्।',
    documentUrl: '/cb.pdf',
    imageUrl:
      id === 1
        ? '/IMG-6.jpg'
        : createNoticeImage(id, badge),
  }
})

function NoticePopup() {
  const [isOpen, setIsOpen] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isImageOpen, setIsImageOpen] = useState(false)
  const activeNotice = notices[activeIndex]

  useEffect(() => {
    const openNotificationCenter = () => setIsOpen(true)
    window.addEventListener('open-notification-center', openNotificationCenter)
    return () => window.removeEventListener('open-notification-center', openNotificationCenter)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (isImageOpen) setIsImageOpen(false)
        else setIsOpen(false)
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => (current - 1 + notices.length) % notices.length)
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => (current + 1) % notices.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, isImageOpen])

  if (!isOpen) return null

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + notices.length) % notices.length)
  }

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % notices.length)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false)
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-popup-title"
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              Notification Center
            </p>
            <h2 id="notice-popup-title" className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">
              महत्त्वपूर्ण सूचनाहरू
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close notices"
            onClick={() => setIsOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="grid min-h-0 flex-1 md:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="border-b border-slate-200 bg-slate-50 p-3 md:border-b-0 md:border-r md:p-4">
            <div className="flex gap-2 overflow-x-auto pb-1 md:max-h-[440px] md:flex-col md:overflow-y-auto">
              {notices.map((notice, index) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`min-w-[230px] rounded-xl border p-3 text-left transition-all md:min-w-0 ${
                    index === activeIndex
                      ? 'border-emerald-600 bg-emerald-700 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-emerald-300'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className={`text-[9px] font-medium ${
                        index === activeIndex ? 'text-emerald-100' : 'text-slate-400'
                      }`}
                    >
                      सू. नं. {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-medium text-slate-400">
                      {notice.badge}
                    </span>
                  </div>
                  <img
                    src={notice.imageUrl}
                    alt={notice.title}
                    className="h-24 w-full rounded-lg object-cover"
                  />
                  <p
                    className={`mt-1.5 truncate text-[10px] ${
                      index === activeIndex ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {notice.date}
                  </p>
                </button>
              ))}
            </div>
          </aside>

          <article className="relative flex min-h-[330px] flex-col justify-between overflow-y-auto p-5 sm:min-h-[420px] sm:p-8">
            <div>
              <button
                type="button"
                aria-label="Open notice image in full screen"
                onClick={() => setIsImageOpen(true)}
                className="group relative mb-5 block w-full overflow-hidden rounded-xl bg-slate-100 shadow-sm"
              >
                <img
                  src={activeNotice.imageUrl}
                  alt={activeNotice.title}
                  width={activeNotice.id === 1 ? 1003 : undefined}
                  height={activeNotice.id === 1 ? 780 : undefined}
                  style={
                    activeNotice.id === 1
                      ? {
                          maxWidth: '100%',
                          height: 'auto',
                          display: 'block',
                          marginLeft: 'auto',
                          marginRight: 'auto',
                        }
                      : {
                          width: '100%',
                          height: 'auto',
                          display: 'block',
                          objectFit: 'contain',
                        }
                  }
                />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/75 text-white shadow-md transition-transform group-hover:scale-105">
                  <FiMaximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              <span className="mb-3 inline-block rounded-md bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                {activeNotice.badge}
              </span>
              <p className="mb-2 text-xs font-semibold text-slate-400">{activeNotice.date}</p>
              <h3 className="max-w-xl text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                {activeNotice.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                {activeNotice.description}
              </p>
              <a
                href={activeNotice.documentUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-800"
              >
                <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                Notice Document हेर्नुहोस्
              </a>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-400">
                {activeIndex + 1} / {notices.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous notice"
                  onClick={showPrevious}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next notice"
                  onClick={showNext}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white transition-colors hover:bg-emerald-800"
                >
                  <FiChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      {isImageOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/95 p-3 sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsImageOpen(false)
          }}
        >
          <button
            type="button"
            aria-label="Close full image"
            onClick={() => setIsImageOpen(false)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-colors hover:bg-slate-100"
          >
            <FiX className="h-6 w-6" aria-hidden="true" />
          </button>
          <img
            src={activeNotice.imageUrl}
            alt={activeNotice.title}
            className="max-h-[92vh] max-w-[96vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}

export default NoticePopup
