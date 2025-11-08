import IdeaCard from './IdeaCard'
import './YourIdeasBoardSection.css'

function YourIdeasBoardSection() {
  const ideas = [
    {
      id: 1,
      title: 'Smart Campus Navigator',
      category: 'EdTech',
      hearts: 3,
      fires: 2,
      stars: 2,
      votes: 7
    },
    {
      id: 2,
      title: 'Eco Commute Planner',
      category: 'Sustainability',
      hearts: 2,
      fires: 2,
      stars: 0,
      votes: 4
    },
    {
      id: 3,
      title: 'Midnight Snack Finder',
      category: 'Funny Ideas',
      hearts: 5,
      fires: 4,
      stars: 3,
      votes: 12
    }
  ]

  return (
    <section className="your-ideas-section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="section-icon">⭐</span>
          Your Ideas Board
        </h2>
        <button className="add-note-button">
          <span>+</span>
          Add Sticky Note
        </button>
      </div>
      <div className="ideas-grid">
        {ideas.map((idea) => (
          <IdeaCard
            key={idea.id}
            title={idea.title}
            category={idea.category}
            hearts={idea.hearts}
            fires={idea.fires}
            stars={idea.stars}
            votes={idea.votes}
          />
        ))}
      </div>
    </section>
  )
}

export default YourIdeasBoardSection

