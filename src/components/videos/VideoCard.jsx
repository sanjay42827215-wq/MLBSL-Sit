import { useState } from 'react'
import { FiPlay } from 'react-icons/fi'

function VideoCard({ thumbnail, duration, title, subtitle, onPlay }) {
  const [imgError, setImgError] = useState(false)

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onPlay()
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onPlay}
      onKeyDown={handleKeyDown}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl bg-[#0b1320] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
      aria-label={`Play ${title}`}
    >
      <div className="relative h-52 w-full overflow-hidden bg-[#060b14]">
        {!imgError && thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#070d19] to-[#0b1320]" />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1320] to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:bg-red-500">
            <FiPlay className="ml-0.5 h-5 w-5 fill-white text-white" aria-hidden="true" />
          </div>
        </div>

        <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-white">
          {duration}
        </span>
      </div>

      <div className="px-5 pb-5 pt-2">
        <h3 className="mb-1 text-base font-bold leading-snug text-white transition-colors group-hover:text-emerald-400">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-slate-400">
          {subtitle}
        </p>
      </div>
    </article>
  )
}

export default VideoCard
