import { useState } from 'react'
import Bouchra from './components/Bouchra'
import HolaM from './components/HolaM'  
import News from './components/news/news'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className="text-2xl font-bold text-center mb-8">News</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 mx-auto max-w-7xl px-4">
      <News
        title="New AI Tool Revolutionizes Education"
        body="A new AI-based tool is being implemented across various educational platforms to personalize student learning and enhance academic performance through real-time data analysis."
        category="Technology"
      />
      <News
        title="Historic Peace Agreement Signed"
        body="Leaders from conflicting nations have signed a historic peace agreement, marking a significant step towards resolving long-standing tensions and fostering regional stability."
        category="Politics"
      />
      <News
        title="Team Wins National Championship"
        body="After an intense season, the team secured the national title in a thrilling final match that was decided in the last minutes of the game."
        category="Sports"
      />
      <News
        title="Economic Growth Exceeds Expectations"
        body="The official report shows GDP growth higher than analysts predicted, driven mainly by the technology sector and increased exports."
        category="Economy"
      />
      <News
        title="New Social Media Platform Gains Millions of Users"
        body="An innovative app focused on short-form content has surpassed 10 million users within its first month of launch."
        category="Technology"
      />
      <News
        title="Movie Premiere Breaks Box Office Records"
        body="The newly released film became the biggest opening of the year, exceeding revenue expectations set by industry experts."
        category="Entertainment"
      />
      <News
        title="Medical Breakthrough Shows Promise in Cancer Treatment"
        body="Researchers announced positive results from a clinical trial that could revolutionize treatment using personalized therapies."
        category="Health"
      />
      <News
        title="Company Launches 100% Electric Car with Extended Range"    
        body="The new electric vehicle offers over 600 kilometers of range per charge, positioning itself as one of the most efficient models on the market."
        category="Technology"
      />      
      <News
        title="Severe Storm Impacts Several Regions"
        body="Authorities reported heavy rainfall and flooding across multiple areas, advising residents to take precautionary measures."
        category="Weather"
      />
    </div>
    </>
  )
}

export default App
