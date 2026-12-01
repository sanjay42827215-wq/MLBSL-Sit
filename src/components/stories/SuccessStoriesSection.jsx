import { useEffect, useState } from 'react'
import { FiX } from 'react-icons/fi'
import storyImageOne from '../../assets/Images/img1.jpg'
import storyImageTwo from '../../assets/Images/img2.jpg'
import storyImageThree from '../../assets/Images/img3.jpg'
import StoryCard from './StoryCard'

const storiesData = [
  {
    id: 1,
    authorBadge: 'सुनिता चौधरी (सप्तरी)',
    title: 'उद्यमशीलताको यात्रा',
    excerpt:
      'साना कर्जाबाट सुरु गरी आज आफ्नै कृषि फार्म सञ्चालन गर्दै हुनुहुन्छ। लघुवित्तको नियमित बचत र सल्लाहले गर्दा आत्मनिर्भर बन्न सफल भएँ।',
    fullStory:
      'सुनिता चौधरीले सानो कृषि उद्यमबाट आफ्नो यात्रा सुरु गरेकी थिइन्। नियमित बचत, जिम्मेवार ऋणको उपयोग र संस्थाबाट प्राप्त सल्लाहले उनीहरुले कृषि फार्म विस्तार गर्न सकिन्। अहिले उनी परिवारका लागि स्थिर आम्दानी बनाउन सफल भइसकेकी छन्।',
    image: storyImageOne,
  },
  {
    id: 2,
    authorBadge: 'उर्मिला यादव (सिराहा)',
    title: 'सफलताको कथा',
    excerpt:
      'महिला समूहमा आबद्ध भई हस्तकला र कपडा पसल सुरुवात। संस्थाको वित्तीय साक्षरता तालिमले व्यवसाय विस्तार गर्न ठूलो सहयोग पुऱ्यायो।',
    fullStory:
      'महिला समूहमा आबद्ध भएर उर्मिला यादवले हस्तकला तथा कपडाको पसल सुरु गरिन्। वित्तीय साक्षरता तालिमले खर्च व्यवस्थापन, बचत र भविष्यको योजना बनाउन सहयोग गर्यो। आज उनको व्यवसाय समूहका धेरै महिलाहरूका लागि रोजगारीको साधन बनेको छ।',
    image: storyImageTwo,
  },
  {
    id: 3,
    authorBadge: 'सुशीला देवी (महोत्तरी)',
    title: 'स्वावलम्बी महिला',
    excerpt:
      'पशुपालन कर्जा मार्फत दुग्ध व्यवसाय वृद्धि गर्दै आत्मनिर्भरता तर्फ। बच्चाहरूलाई उच्च शिक्षा दिलाउन सफल भएकोमा खुसी हुनुहुन्छ।',
    fullStory:
      'सुशीला देवीले पशुपालन कर्जाको माध्यमबाट दुग्ध व्यवसाय विस्तार गरिन्। उत्पादको नियमित बिक्री र बचतले परिवारको आर्थिक अवस्था सुधारियो। उनले बच्चाहरूको शिक्षा सुनिश्चित गर्न पनि सफलता प्राप्त गरिन्।',
    image: storyImageThree,
  },
]

function SuccessStoriesSection({ onSelectStory }) {
  const [selectedStory, setSelectedStory] = useState(null)

  useEffect(() => {
    if (!selectedStory) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setSelectedStory(null)
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [selectedStory])

  const handleReadStory = (story) => {
    setSelectedStory(story)
    if (onSelectStory) onSelectStory(story)
  }

  return (
    <>
      <section className="bg-slate-50/70 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-emerald-950 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-100">
              STORY BOARD
            </span>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Success Stories &amp; Impact
            </h2>
            <p className="text-sm text-slate-500 sm:text-base">
              Real stories of transformation, entrepreneurship, and community growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {storiesData.map((story) => (
              <StoryCard
                key={story.id}
                image={story.image}
                authorBadge={story.authorBadge}
                title={story.title}
                excerpt={story.excerpt}
                onReadStory={() => handleReadStory(story)}
              />
            ))}
          </div>
        </div>
      </section>

      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedStory(null)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-dialog-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <img
              src={selectedStory.image}
              alt={selectedStory.authorBadge}
              className="h-64 w-full object-cover object-top"
            />
            <button
              type="button"
              aria-label="Close story"
              onClick={() => setSelectedStory(null)}
              className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md"
            >
              <FiX className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="p-6 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                {selectedStory.authorBadge}
              </p>
              <h3 id="story-dialog-title" className="mb-4 text-2xl font-extrabold text-slate-900">
                {selectedStory.title}
              </h3>
              <p className="leading-relaxed text-slate-600">{selectedStory.fullStory}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default SuccessStoriesSection
