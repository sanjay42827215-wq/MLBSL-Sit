import React from 'react'
import Hero from './Hero'
import KeyOfficersSection from '../components/officers/KeyOfficersSection'
import NewsEventsSection from '../components/updates/NewsEventsSection'
import SuccessStoriesSection from '../components/stories/SuccessStoriesSection'
import VideoHighlightsSection from '../components/videos/VideoHighlightsSection'



function Home() {
  return (
    <div>
       <Hero />
       <KeyOfficersSection />
       <NewsEventsSection />
       <SuccessStoriesSection />
       <VideoHighlightsSection />
    </div>
  )
}

export default Home