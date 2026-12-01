function Introduction() {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="mb-8 border-b border-slate-100 pb-6">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            About Us
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Introduction
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500">
            Mahuli Laghubitta Bittiya Sanstha Limited
          </p>
        </div>

        <div
          itemProp="articleBody"
          className="space-y-6 text-justify text-base leading-relaxed text-slate-700 sm:text-lg"
        >
          <p>
            <span className="font-semibold text-slate-900">
              Mahuli Laghubitta Bittiya Sanstha Limited
            </span>{" "}
            is a national-level “D” Class Microfinance Financial Institution licensed by Nepal Rastra Bank.
          </p>

          <p>
            Built on a strong foundation of community-based financial experience and social responsibility,
            Mahuli Laghubitta is committed to connecting financially underserved and low-income communities
            with accessible, reliable, and responsible financial services.
          </p>

          <p>
            Our services focus particularly on the economic empowerment of women, rural communities, small
            entrepreneurs, and families seeking sustainable income opportunities. Through the promotion of
            savings, productive financing, micro-enterprise development, and financial awareness, we aim to
            support our members on their journey towards greater economic capability and self-reliance.
          </p>

          <p>
            We believe that financial services should create value beyond financial transactions. Improving
            member income, supporting enterprise development, strengthening household financial security, and
            contributing to sustainable economic activity within communities are central to our purpose.
          </p>

          <p>
            Guided by good corporate governance, financial discipline, effective risk management, technology,
            and a member-centric approach, Mahuli Laghubitta continues its journey towards becoming a stronger,
            modern, and sustainable financial institution.
          </p>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <blockquote className="rounded-r-lg border-l-4 border-emerald-600 bg-emerald-50/50 py-1 pl-4">
              <p className="text-slate-800 italic">
                Inspired by our spirit of{" "}
                <strong className="font-bold text-emerald-800 not-italic">
                  “For Everyone, Forever,”
                </strong>{" "}
                we remain committed to connecting financial inclusion with opportunity, entrepreneurship,
                and sustainable prosperity.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Introduction
