import { FaArrowRight, FaFacebook, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import MicrofinanceHero from '../components/hero/MicrofinanceHero'

function Hero() {
    const handleReadMore = () => {
        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleExploreProducts = () => {
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <main>
            <MicrofinanceHero
                onReadMore={handleReadMore}
                onExploreProducts={handleExploreProducts}
            />

            <section id="about" className="border-b border-slate-100 bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 shadow-sm sm:p-10">
                        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
                            <div className="shrink-0 text-center">
                                <div className="relative inline-block">
                                    <div className="h-56 w-48 overflow-hidden rounded-2xl border-4 border-white bg-slate-200 shadow-xl sm:h-64 sm:w-56">
                                        <img
                                            src="Mr. Saroj Kumar Singh.png"
                                            alt="Chief Executive Officer"
                                            className="h-full w-full object-cover object-top"
                                        />
                                    </div>
                                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white shadow-md">
                                        Chief Executive Officer
                                    </span>
                                </div>
                                <h4 className="mt-5 text-base font-bold text-slate-900">Chief Executive Officer</h4>
                                <p className="text-xs font-semibold text-emerald-700">Mahuli Laghubitta Bittiya Sanstha Ltd.</p>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="inline-block border-b-2 border-emerald-600 pb-1">
                                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Leadership Message</h3>
                                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Message from the Chief Executive Officer</h2>
                                </div>

                                <div className="space-y-3 text-sm leading-relaxed text-slate-600">
                                    <p className="font-medium italic text-slate-800">
                                        "Dear Members, Shareholders, Regulators, Stakeholders and Well-wishers — It is my pleasure to welcome you to the official website of Mahuli Laghubitta Bittiya Sanstha Limited."
                                    </p>
                                    <p>
                                        Throughout my long journey in microfinance, I have had the opportunity to closely witness the lives of our members. I have seen small business owners grow through micro-loans and gradually improve family incomes. I have seen regular savings provide safety nets during unexpected times.
                                    </p>
                                    <p>
                                        Our mission remains firm: to provide ethical, transparent, and high-impact financial products to every doorstep in Nepal. We continue to adopt technology and digital channels while keeping member welfare at the heart of everything we do.
                                    </p>
                                </div>

                                <div className="pt-2">
                                    <button type="button" className="flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-800">
                                        Read Full Message <FaArrowRight className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
           

            <div id="services" className="mx-auto flex max-w-6xl flex-col gap-8 py-8">
                <div className="flex justify-center gap-4 text-center">
                    <a href="cv.pdf" download>
                        <button type="button" className="bg-blue-500 px-4 py-3 font-semibold text-white">
                            Download CV
                        </button>
                    </a>

                    <Link to="/projects">
                        <button type="button" className="border border-gray-300 px-4 py-3">
                            View Projects
                        </button>
                    </Link>
                </div>

                <div className="flex justify-center gap-7 text-2xl text-gray-700">
                    <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
                    <a href="https://www.github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
                    <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
                </div>
            </div>
        </main>
    )
}

export default Hero
