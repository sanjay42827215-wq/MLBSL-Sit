import { FaArrowRight, FaCheck } from 'react-icons/fa'
import ImageSlider from '../ImageSlider'

function MicrofinanceHero({ onReadMore, onExploreProducts }) {
    return (
        <section className="relative overflow-hidden bg-slate-50 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 lg:px-8 lg:pt-8">
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/70 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Financial services for every community
                    </span>

                    <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                        Growing stronger
                        <span className="block text-emerald-700">together.</span>
                    </h1>
                    <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                        Mahuli Laghubitta supports individuals and communities with accessible financial services, helping create opportunities for a more secure future.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={onExploreProducts}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-800"
                        >
                            Explore our services <FaArrowRight aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={onReadMore}
                            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-emerald-700 hover:text-emerald-800"
                        >
                            Learn about Mahuli
                        </button>
                    </div>

                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                        <li className="inline-flex items-center gap-2">
                            <FaCheck aria-hidden="true" className="text-emerald-600" />
                            Community focused
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <FaCheck aria-hidden="true" className="text-emerald-600" />
                            Serving across Nepal
                        </li>
                    </ul>
                </div>

                <div className="relative mx-auto w-full max-w-2xl">
                    <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-3xl bg-emerald-200/70" />
                    <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-slate-900/15">
                        <ImageSlider />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
                                Mahuli Laghubitta
                            </p>
                            <p className="mt-1 text-lg font-bold sm:text-xl">
                                Building stronger communities through inclusion
                            </p>
                        </div>
                    </div>
                    {/* <div className="absolute -right-2 top-6 rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:-right-5">
                        <p className="text-xs font-semibold text-slate-500">A national-level</p>
                        <p className="text-sm font-extrabold text-emerald-800">Class &quot;D&quot; institution</p>
                    </div> */}
                </div>
            </div>
        </section>
    )
}

export default MicrofinanceHero
