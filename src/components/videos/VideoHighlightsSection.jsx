import { useEffect, useState } from 'react'
import { FiChevronRight, FiX } from 'react-icons/fi'
import storyImageOne from '../../assets/Images/IMG-5.jpg'
import storyImageTwo from '../../assets/Images/IMG-4.jpg'
import VideoCard from './VideoCard'

const videosData = [
  {
    id: 1,
    title: "नेपाल राष्ट्र बैंक वर्ग 'घ' इजाजतपत्र प्राप्त संस्था",
    subtitle: 'महुली लघुवित्त वित्तीय संस्थाको परिचय र सेवाहरू',
    duration: '04:15',
    thumbnail: '/images/intro-video.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'वित्तीय साक्षरता तथा सचेतना कार्यक्रम',
    subtitle: 'ग्रामीण क्षेत्रका महिलाहरूको आर्थिक सशक्तीकरण',
    duration: '06:40',
    thumbnail: storyImageOne,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    title: 'सफलताको गाथा - ग्राहक अनुभव',
    subtitle: 'महुली लघुवित्तसँग जोडिएपछि परिवर्तन भएका जीवनहरू',
    duration: '03:50',
    thumbnail: storyImageTwo,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

function VideoHighlightsSection({ onViewAll }) {
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    if (!activeVideo) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setActiveVideo(null)
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [activeVideo])

  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                MULTIMEDIA GALLERY
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Video Highlights
              </h2>
            </div>

            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex cursor-pointer items-center gap-1 self-start text-xs font-bold text-emerald-800 transition-colors hover:text-emerald-600 sm:self-auto sm:text-sm"
            >
              <span>View All Videos</span>
              <FiChevronRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videosData.map((video) => (
              <VideoCard
                key={video.id}
                thumbnail={video.thumbnail}
                duration={video.duration}
                title={video.title}
                subtitle={video.subtitle}
                onPlay={() => setActiveVideo(video)}
              />
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-dialog-title"
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
              <h3 id="video-dialog-title" className="truncate text-sm font-semibold text-white">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="cursor-pointer p-1 text-slate-400 transition-colors hover:text-white"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`${activeVideo.videoUrl}?autoplay=1`}
                title={activeVideo.title}
                className="h-full w-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default VideoHighlightsSection
