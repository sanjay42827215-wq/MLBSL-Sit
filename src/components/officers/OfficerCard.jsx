import { FaEnvelope, FaPhone } from 'react-icons/fa'

function OfficerCard({ role, name, phone, email }) {
  const initials = name
    .replace(/^(Mr\.|Ms\.|Mrs\.)\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  const primaryPhone = phone.split('/')[0].trim().replace(/[^\d+]/g, '')

  return (
    <article className="flex flex-col items-center rounded-2xl border border-gray-200/80 bg-white p-8 text-center shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div
        aria-hidden="true"
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-2xl font-bold text-emerald-700"
      >
        {initials}
      </div>

      <span className="mb-3 rounded-full bg-emerald-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
        {role}
      </span>

      <h3 className="mb-5 text-lg font-bold text-slate-900">{name}</h3>

      <div className="my-1 mb-5 w-full border-t border-gray-100" />

      <div className="space-y-2.5 text-sm text-slate-600">
        <a
          href={`tel:${primaryPhone}`}
          className="flex items-center justify-center gap-2 transition-colors hover:text-emerald-700"
        >
          <FaPhone aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{phone}</span>
        </a>

        <a
          href={`mailto:${email}`}
          className="flex items-center justify-center gap-2 transition-colors hover:text-emerald-700"
        >
          <FaEnvelope aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{email}</span>
        </a>
      </div>
    </article>
  )
}

export default OfficerCard
