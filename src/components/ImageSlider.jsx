import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import img1 from '../assets/Images/IMG-1.jpg'
import img2 from '../assets/Images/IMG-2.jpg'
import img3 from '../assets/Images/IMG-3.jpg'
import img4 from '../assets/Images/IMG-4.jpg'

const slides = [
    { src: img1, alt: 'Representatives at a Mahuli Laghubitta event' },
    { src: img2, alt: 'A speaker at a Mahuli Laghubitta event' },
    { src: img3, alt: 'Mahuli Laghubitta annual gathering' },
    { src: img4, alt: 'Abstract purple and pink background' },
]

function ImageSlider() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        if (isPaused) return

        const timer = window.setInterval(() => {
            setCurrentSlide((slide) => (slide + 1) % slides.length)
        }, 4000)

        return () => window.clearInterval(timer)
    }, [isPaused])

    const showPrevious = () => {
        setCurrentSlide((slide) => (slide - 1 + slides.length) % slides.length)
    }

    const showNext = () => {
        setCurrentSlide((slide) => (slide + 1) % slides.length)
    }

    return (
        <section
            className="relative w-full overflow-hidden"
            aria-label="Image slideshow"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide) => (
                    <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className="h-[18rem] w-full shrink-0 object-cover sm:h-[24rem]"
                    />
                ))}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            <button
                type="button"
                onClick={showPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-gray-800 shadow-lg transition hover:bg-white"
                aria-label="Previous image"
            >
                <FiChevronLeft className="text-xl" />
            </button>

            <button
                type="button"
                onClick={showNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-gray-800 shadow-lg transition hover:bg-white"
                aria-label="Next image"
            >
                <FiChevronRight className="text-xl" />
            </button>

            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2.5 rounded-full transition-all ${
                            index === currentSlide ? 'w-8 bg-white' : 'w-2.5 bg-white/60'
                        }`}
                        aria-label={`Show image ${index + 1}`}
                        aria-current={index === currentSlide ? 'true' : undefined}
                    />
                ))}
            </div>
        </section>
    )
}

export default ImageSlider
