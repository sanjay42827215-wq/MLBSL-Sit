import { useState } from 'react'
import { FaFileAlt, FaCalendarAlt } from 'react-icons/fa'
import UpdateCard from './UpdateCard'

const noticesData = [
  {
    id: 1,
    badge: 'Notice',
    date: 'Nov 04, 2024',
    title: 'श्रम, रोजगार तथा सामाजिक सुरक्षा सूचना प्रकाशित',
    subtitle: 'साधारण सभा सम्बन्धी प्रारम्भिक विवरण तथा प्रतिनिधिको मनोनयन सूचना।',
  },
  {
    id: 2,
    badge: 'Financial Result',
    date: 'Oct 28, 2024',
    title: 'प्रथम त्रैमासिक वित्तीय विवरण तथा अपरिस्कृत रिपोर्ट',
    subtitle: 'आर्थिक वर्ष २०८१/८२ को पहिलो त्रैमासिक नाफा-नोक्सान विवरण जारी।',
  },
  {
    id: 3,
    badge: 'Notice',
    date: 'Oct 15, 2024',
    title: 'महुली लघुवित्त वित्तीय संस्थाद्वारा खुला प्रतियोगिता परीक्षाको नतिजा',
    subtitle: 'कनिष्ठ सहायक पदको लिखित तथा अन्तर्वार्ता परीक्षाको योग्यताक्रम प्रकाशित।',
  },
]

const eventsData = [
  {
    id: 1,
    badge: 'Training',
    date: 'Nov 02, 2024',
    title: 'ACCOUNTING & RECORD MANAGEMENT TRAINING (BARDIBAS, GAURIA, CHITWAN)',
    subtitle: 'Venue: Gauria Regional Office',
  },
  {
    id: 2,
    badge: 'Capacity Building',
    date: 'Oct 20, 2024',
    title: 'ACCOUNTING & RECORD MANAGEMENT TRAINING (EAST REGION / SAPTARI, SIRAHA)',
    subtitle: 'Venue: Lahan Branch Office',
  },
  {
    id: 3,
    badge: 'AML/CFT',
    date: 'Oct 05, 2024',
    title: 'AML/CFT TRAINING PARTICIPANT NAME LIST & SCHEDULE 2081',
    subtitle: 'Venue: Head Office Training Hall',
  },
]

function NewsEventsSection() {
  const [activeTab, setActiveTab] = useState('news')

  return (
    <section className="bg-slate-50/60 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              UPDATES &amp; ANNOUNCEMENTS
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              News &amp; Events Published
            </h2>
          </div>

          <div
            className="inline-flex self-start rounded-xl bg-slate-100 p-1 sm:self-auto"
            role="tablist"
            aria-label="Updates"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'news'}
              onClick={() => setActiveTab('news')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'news'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              News &amp; Notices
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'events'}
              onClick={() => setActiveTab('events')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'events'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Events &amp; Trainings
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div
            role="tabpanel"
            className={activeTab === 'events' ? 'hidden lg:block opacity-75' : 'block'}
          >
            <div className="mb-4 flex items-center gap-2">
              <FaFileAlt aria-hidden="true" className="h-4 w-4 text-emerald-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Latest Corporate Notices
              </h3>
            </div>

            <div className="space-y-4">
              {noticesData.map((notice) => (
                <UpdateCard
                  key={notice.id}
                  badge={notice.badge}
                  badgeVariant="green"
                  date={notice.date}
                  title={notice.title}
                  subtitle={notice.subtitle}
                  layout="inline"
                />
              ))}
            </div>
          </div>

          <div
            role="tabpanel"
            className={activeTab === 'news' ? 'hidden lg:block' : 'block'}
          >
            <div className="mb-4 flex items-center gap-2">
              <FaCalendarAlt aria-hidden="true" className="h-4 w-4 text-emerald-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Published Events &amp; Schedule
              </h3>
            </div>

            <div className="space-y-4">
              {eventsData.map((event) => (
                <UpdateCard
                  key={event.id}
                  badge={event.badge}
                  badgeVariant="amber"
                  date={event.date}
                  title={event.title}
                  subtitle={event.subtitle}
                  layout="split"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsEventsSection
