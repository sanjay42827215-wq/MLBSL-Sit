import OfficerCard from './OfficerCard'

const officersData = [
  {
    id: 1,
    role: 'COMPANY SECRETARY',
    name: 'Mr. S',
    phone: '+977 05',
    email: 'info@mahulimf.com.np',
  },
  {
    id: 2,
    role: 'GRIEVANCE HANDLING OFFICER',
    name: 'Mr. ',
    phone: '+977  / Ext. 2',
    email: 'alesh.chaudhary@mahulimf.com.np',
  },
  {
    id: 3,
    role: 'COMPLIANCE OFFICER',
    name: 'Mr. ',
    phone: '+977 05 / Ext. 2',
    email: 'hi.koa@mahulimf.com.np',
  },
]

function KeyOfficersSection() {
  return (
    <section className="flex min-h-screen flex-col justify-center bg-slate-50/70 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
            Dedicated Governance
          </span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Key Officers &amp; Contact Information
          </h2>
          <p className="text-sm text-slate-500 sm:text-base">
            Direct points of contact for corporate queries, grievances, and compliance inquiries.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {officersData.map((officer) => (
            <OfficerCard key={officer.id} {...officer} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default KeyOfficersSection
