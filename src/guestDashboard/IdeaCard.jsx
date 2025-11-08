import './IdeaCard.css'

function IdeaCard({ title, category, votes, isSpecial }) {
  return (
    <div className={`idea-card ${isSpecial ? 'special' : ''}`}>
      <div className="idea-card-header">
        <h3 className="idea-title">{title}</h3>
        <span className="idea-category">{category}</span>
      </div>
      {isSpecial ? (
        <div className="special-content">
          <p className="special-text">Sign up to post your own idea!</p>
          <div className="idea-votes">
            <span className="vote-icon">❤️</span>
            <span className="vote-count">{votes} votes</span>
          </div>
        </div>
      ) : (
        <div className="idea-votes">
          <span className="vote-icon">❤️</span>
          <span className="vote-count">{votes} votes</span>
        </div>
      )}
    </div>
  )
}

export default IdeaCard

