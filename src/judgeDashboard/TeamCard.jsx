import { useState } from 'react'
import MarksModal from './MarksModal'
import './TeamCard.css'

function TeamCard({ team, currentScores, onSaveMarks, getTotalScore }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddMarks = () => {
    setIsModalOpen(true)
  }

  const handleViewPPT = () => {
    console.log(`View PPT for ${team.name}`)
    // Add your logic here
  }

  const handleSave = (teamId, scores) => {
    onSaveMarks(teamId, scores)
  }

  const totalScore = getTotalScore(currentScores)
  const hasScores = currentScores !== null && totalScore > 0

  return (
    <>
      <div className="team-card">
        <div className="card-header">
          <h3 className="team-name">{team.name}</h3>
          <span className="category-badge">{team.category}</span>
        </div>
        <p className="team-description">{team.description}</p>
        {hasScores && (
          <div className="current-score">
            <span className="score-label">Total Score:</span>
            <span className="score-value">{totalScore} / 30</span>
            {currentScores && (
              <div className="score-breakdown">
                <div className="breakdown-item">
                  <span className="breakdown-label">💡 Innovation:</span>
                  <span className="breakdown-value">{currentScores.innovation || 0}/10</span>
                </div>
                <div className="breakdown-item">
                  <span className="breakdown-label">⚙️ Technical:</span>
                  <span className="breakdown-value">{currentScores.technical || 0}/10</span>
                </div>
                <div className="breakdown-item">
                  <span className="breakdown-label">🎤 Presentation:</span>
                  <span className="breakdown-value">{currentScores.presentation || 0}/5</span>
                </div>
                <div className="breakdown-item">
                  <span className="breakdown-label">🧩 Problem Solving:</span>
                  <span className="breakdown-value">{currentScores.problemSolving || 0}/5</span>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="card-actions">
          <button className="add-marks-button" onClick={handleAddMarks}>
            {hasScores ? 'Update Marks' : 'Add Marks'}
          </button>
          <button className="view-ppt-button" onClick={handleViewPPT}>
            View PPT
          </button>
        </div>
      </div>
      <MarksModal
        team={team}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        currentScores={currentScores}
      />
    </>
  )
}

export default TeamCard

