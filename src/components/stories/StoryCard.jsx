import { FiChevronRight } from 'react-icons/fi'

function StoryCard({ image, authorBadge, title, excerpt, onReadStory }) {
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xs transition-all duration-300 hover:shadow-md">
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={authorBadge}
            className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 rounded-md bg-emerald-950/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
            {authorBadge}
          </span>
        </div>

        <div className="p-6 pb-4">
          <h3 className="mb-2.5 text-lg font-bold leading-snug text-slate-900">
            {title}
          </h3>
          <p className="text-xs leading-relaxed text-slate-500 sm:text-[13px]">
            {excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <button
          type="button"
          onClick={onReadStory}
          className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-900 active:scale-[0.99]"
        >
          <span>Read Story</span>
          <FiChevronRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default StoryCard
