import { useRef } from 'react'
import Header from './Header'
import Dock from '../components/Dock'
import JudgeDashboardTitle from './JudgeDashboardTitle'
import TeamsPanelSection from './TeamsPanelSection'
import LeaderboardSection from './LeaderboardSection'
import AISummarySection from './AISummarySection'
import './JudgeDashboard.css'

function JudgeDashboard({ onRoleChange, teamScores, onSaveMarks, getTotalScore }) {
  const dashboardRef = useRef(null)
  const teamsRef = useRef(null)
  const leaderboardRef = useRef(null)
  const profileRef = useRef(null)
  const contentRef = useRef(null)

  const scrollToSection = (ref) => {
    if (ref && ref.current && contentRef.current) {
      const container = contentRef.current
      const element = ref.current
      const containerRect = container.getBoundingClientRect()
      const elementRect = element.getBoundingClientRect()
      const scrollTop = container.scrollTop
      const offsetTop = elementRect.top - containerRect.top + scrollTop - 20
      
      container.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  const dockItems = [
    { icon: <span style={{ fontSize: '18px' }}>🏠</span>, label: 'Dashboard', onClick: () => scrollToSection(dashboardRef) },
    { icon: <span style={{ fontSize: '18px' }}>👥</span>, label: 'Teams', onClick: () => scrollToSection(teamsRef) },
    { icon: <span style={{ fontSize: '18px' }}>🏆</span>, label: 'Leaderboard', onClick: () => scrollToSection(leaderboardRef) },
    { icon: <span style={{ fontSize: '18px' }}>👤</span>, label: 'Profile', onClick: () => scrollToSection(profileRef) },
  ]

  return (
    <div className="judge-dashboard">
      <Header onRoleChange={onRoleChange} />
      <div ref={contentRef} className="dashboard-content">
        <main className="main-content">
          <div ref={dashboardRef}>
            <JudgeDashboardTitle />
          </div>
          <div ref={teamsRef}>
            <TeamsPanelSection 
              teamScores={teamScores} 
              onSaveMarks={onSaveMarks}
              getTotalScore={getTotalScore}
            />
          </div>
          <div ref={leaderboardRef}>
            <LeaderboardSection 
              teamScores={teamScores}
              getTotalScore={getTotalScore}
            />
          </div>
          <div ref={profileRef}>
            <AISummarySection />
          </div>
        </main>
      </div>
      <Dock 
        items={dockItems}
        panelHeight={68}
        baseItemSize={50}
        magnification={70}
      />
    </div>
  )
}

export default JudgeDashboard

