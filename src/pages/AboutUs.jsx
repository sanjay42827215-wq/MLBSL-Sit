import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

const boardOfDirectors = {
  chairman: {
    name: "",
    role: "Chairman",
  },
  row1: [
    { name: "", role: "Director (Promoter)" },
    { name: "", role: "Director (Promoter)" },
    { name: "", role: "Director (Public)" },
  ],
  row2: [
    { name: "", role: "Director (Public)" },
    { name: "", role: "Independent Director" },
  ],
}

const managementTeam = {
  ceo: {
    name: "",
    role: "Chief Executive Officer (CEO)",
  },
  members: [
    { name: "", role: "Head - Operation & Human Resource Management" },
    { name: "", role: "Head - Compliance & Risk Management" },
    { name: "", role: "Head - General Administration" },
    { name: "", role: "Head - Loan Recovery, Monitoring & Legal Dept." },
    { name: "", role: "Head - Credit Administration & Business Promotion" },
    { name: "", role: "Head - IT & Management Information System" },
    { name: "", role: "Head - Finance, Accounts & Planning" },
    { name: "", role: "Head - Training, Research, Development & Internal Audit" },
  ],
}

const corporateTeamHeads = {
  topHeads: [
    { name: "", role: "Head - Internal Audit Department" },
    { name: "", role: "Loan Recovery, Monitoring & Legal Department" },
  ],
  members: [
    { name: "", role: "Finance, Accounts & Planning Department" },
    { name: "", role: "Credit Administration & Business Promotion" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Lahan)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Lahan)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Bardibas)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Bardibas)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Bardibas)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Bardibas)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Bardibas)" },
    { name: "", role: "Internal Audit Department" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Biratnagar)" },
    { name: "", role: "Monitoring & Supervision Department (Provincial Office, Biratnagar)" },
  ],
}

function AboutUs() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" })
    }
  }, [hash])

  return (
    <main className="mx-auto max-w-6xl space-y-20 px-4 py-12 text-gray-800">
      <section id="board-of-directors" className="scroll-mt-24">
        <SectionHeading>Board of Directors</SectionHeading>
        <div className="flex flex-col items-center space-y-6">
          <BodCard person={boardOfDirectors.chairman} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {boardOfDirectors.row1.map((person, index) => (
              <BodCard key={`director-row1-${index}`} person={person} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {boardOfDirectors.row2.map((person, index) => (
              <BodCard key={`director-row2-${index}`} person={person} />
            ))}
          </div>
        </div>
      </section>

      <section id="management-team" className="scroll-mt-24">
        <SectionHeading>Management Team</SectionHeading>
        <div className="mb-8 flex flex-col items-center rounded-md border border-green-100 bg-[#f1f8f1] p-6 text-center shadow-sm">
          <ProfileImage
            person={managementTeam.ceo}
            className="mb-3 h-32 w-28 border border-gray-300 bg-white object-cover"
          />
          <h3 className="text-sm font-bold text-gray-900">{displayName(managementTeam.ceo)}</h3>
          <p className="mt-1 text-xs text-gray-600">{managementTeam.ceo.role}</p>
        </div>
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
          {managementTeam.members.map((member, index) => (
            <LightGreenCard key={`management-member-${index}`} person={member} />
          ))}
        </div>
      </section>

      <section id="corporate-team-head" className="scroll-mt-24">
        <SectionHeading>Corporate Team</SectionHeading>
        <div className="mx-auto mb-8 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          {corporateTeamHeads.topHeads.map((head, index) => (
            <div
              key={`corporate-head-${index}`}
              className="flex flex-col items-center rounded-md border border-green-100 bg-[#f1f8f1] p-6 text-center shadow-sm"
            >
              <ProfileImage
                person={head}
                className="mb-3 h-36 w-32 border border-gray-300 bg-white object-cover"
              />
              <h3 className="text-sm font-bold text-gray-900">{displayName(head)}</h3>
              <p className="mt-1 text-xs text-gray-600">{head.role}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {corporateTeamHeads.members.map((member, index) => (
            <LightGreenCard key={`corporate-member-${index}`} person={member} compact />
          ))}
        </div>
      </section>
    </main>
  )
}

function SectionHeading({ children }) {
  return (
    <h2 className="mb-8 border-b pb-2 text-xl font-bold text-blue-900">
      {children}
    </h2>
  )
}

function displayName(person) {
  return person.name.trim() || "Details to be updated"
}

function ProfileImage({ person, className }) {
  const [unavailable, setUnavailable] = useState(!person.image)

  if (unavailable) {
    const name = person.name.replace(/^(Mr\.|Mrs\.)\s*/, "").trim()
    const initials = name ? name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("") : "?"

    return (
      <div
        role="img"
        aria-label={`Portrait unavailable for ${displayName(person)}`}
        className={`${className} flex items-center justify-center text-2xl font-semibold text-emerald-800`}
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={person.image}
      alt={displayName(person)}
      className={className}
      onError={() => setUnavailable(true)}
    />
  )
}

function BodCard({ person }) {
  return (
    <div className="flex w-48 flex-col border-2 border-green-700 bg-white shadow-sm">
      <div className="h-44 w-full overflow-hidden bg-gray-100">
        <ProfileImage person={person} className="h-full w-full object-cover" />
      </div>
      <div className="bg-green-700 px-2 py-2 text-center text-white">
        <p className="text-xs font-semibold leading-tight">{displayName(person)}</p>
        <p className="mt-0.5 text-[11px] text-green-100">{person.role}</p>
      </div>
    </div>
  )
}

function LightGreenCard({ person, compact = false }) {
  return (
    <div className="flex flex-col items-center rounded border border-green-100 bg-[#f1f8f1] p-3 text-center shadow-sm transition-shadow hover:shadow">
      <ProfileImage
        person={person}
        className={`${compact ? "h-24 w-20" : "h-28 w-24"} mb-2.5 border border-gray-300 bg-white object-cover`}
      />
      <h3 className="text-xs font-bold leading-snug text-gray-900">{displayName(person)}</h3>
      <p className="mt-1 text-[11px] leading-tight text-gray-600">{person.role}</p>
    </div>
  )
}

export default AboutUs
