import { useRef } from 'react'
import Header from './Header'
import Dock from '../components/Dock'
import WelcomeSection from './WelcomeSection'
import CollaborativeIdeaBoardCard from './CollaborativeIdeaBoardCard'
import YourIdeasBoardSection from './YourIdeasBoardSection'
import MemoryCapsulesSection from './MemoryCapsulesSection'
import SharedLeaderboard from '../components/SharedLeaderboard'
import SharedAnnouncementBoard from '../components/SharedAnnouncementBoard'
import './ParticipantDashboard.css'

function ParticipantDashboard({ onRoleChange, teamScores, getTotalScore, announcements }) {
  const dashboardRef = useRef(null)
  const myIdeasRef = useRef(null)
  const capsulesRef = useRef(null)
  const leaderboardRef = useRef(null)
  const announcementsRef = useRef(null)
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
    { icon: <span style={{ fontSize: '18px' }}>💡</span>, label: 'My Ideas', onClick: () => scrollToSection(myIdeasRef) },
    { icon: <span style={{ fontSize: '18px' }}>📦</span>, label: 'Capsules', onClick: () => scrollToSection(capsulesRef) },
    { icon: <span style={{ fontSize: '18px' }}>📢</span>, label: 'Announcements', onClick: () => scrollToSection(announcementsRef) },
    { icon: <span style={{ fontSize: '18px' }}>🏆</span>, label: 'Leaderboard', onClick: () => scrollToSection(leaderboardRef) },
  ]

  return (
    <div className="participant-dashboard">
      <Header onRoleChange={onRoleChange} />
      <div ref={contentRef} className="dashboard-content">
        <main className="main-content">
          <div ref={dashboardRef}>
            <WelcomeSection />
            <CollaborativeIdeaBoardCard />
          </div>
          <div ref={myIdeasRef}>
            <YourIdeasBoardSection />
          </div>
          <div ref={capsulesRef}>
            <MemoryCapsulesSection />
          </div>
          <div ref={announcementsRef}>
            <SharedAnnouncementBoard 
              announcements={announcements}
              canEdit={false}
            />
          </div>
          <div ref={leaderboardRef}>
            <SharedLeaderboard teamScores={teamScores} getTotalScore={getTotalScore} />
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

export default ParticipantDashboard

