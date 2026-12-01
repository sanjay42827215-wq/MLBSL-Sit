import { FaCalendarAlt } from 'react-icons/fa'

const UpdateCard = ({
  badge,
  badgeVariant = 'green',
  date,
  title,
  subtitle,
  layout = 'inline',
  onClick,
}) => {
  const badgeStyles = {
    green: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-800',
  }

  return (
    <article
      onClick={onClick}
      className="cursor-pointer rounded-xl border border-gray-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:border-emerald-200 hover:shadow-md"
    >
      <div
        className={`mb-2.5 flex items-center gap-3 ${
          layout === 'split' ? 'justify-between' : 'justify-start'
        }`}
      >
        <span
          className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyles[badgeVariant]}`}
        >
          {badge}
        </span>

        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <FaCalendarAlt aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
          <span>{date}</span>
        </div>
      </div>

      <h3 className="mb-1.5 text-[15px] font-bold leading-snug text-slate-900">
        {title}
      </h3>

      <p className="text-xs leading-relaxed text-slate-500">
        {subtitle}
      </p>
    </article>
  )
}

export default UpdateCard
