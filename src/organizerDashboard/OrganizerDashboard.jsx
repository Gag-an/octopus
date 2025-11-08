import { useRef, useState } from 'react'
import Header from './Header'
import Dock from '../components/Dock'
import OrganizerPanelTitle from './OrganizerPanelTitle'
import EventOverviewSection from './EventOverviewSection'
import JudgeAccessPanelSection from './JudgeAccessPanelSection'
import MemoryCapsuleArchiveSection from './MemoryCapsuleArchiveSection'
import SharedAnnouncementBoard from '../components/SharedAnnouncementBoard'
import AnnouncementModal from '../components/AnnouncementModal'
import ExportEventSummaryButton from './ExportEventSummaryButton'
import SharedLeaderboard from '../components/SharedLeaderboard'
import './OrganizerDashboard.css'

function OrganizerDashboard({ onRoleChange, teamScores, getTotalScore, announcements, onAddAnnouncement }) {
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false)
  const dashboardRef = useRef(null)
  const participantsRef = useRef(null)
  const allIdeasRef = useRef(null)
  const capsulesRef = useRef(null)
  const judgesRef = useRef(null)
  const settingsRef = useRef(null)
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

  const leaderboardRef = useRef(null)

  const dockItems = [
    { icon: <span style={{ fontSize: '18px' }}>🏠</span>, label: 'Dashboard', onClick: () => scrollToSection(dashboardRef) },
    { icon: <span style={{ fontSize: '18px' }}>👥</span>, label: 'Participants', onClick: () => scrollToSection(participantsRef) },
    { icon: <span style={{ fontSize: '18px' }}>💡</span>, label: 'All Ideas', onClick: () => scrollToSection(allIdeasRef) },
    { icon: <span style={{ fontSize: '18px' }}>📦</span>, label: 'Capsules', onClick: () => scrollToSection(capsulesRef) },
    { icon: <span style={{ fontSize: '18px' }}>🏆</span>, label: 'Leaderboard', onClick: () => scrollToSection(leaderboardRef) },
    { icon: <span style={{ fontSize: '18px' }}>⚖️</span>, label: 'Judges', onClick: () => scrollToSection(judgesRef) },
    { icon: <span style={{ fontSize: '18px' }}>⚙️</span>, label: 'Settings', onClick: () => scrollToSection(settingsRef) },
  ]

  return (
    <div className="organizer-dashboard">
      <Header onRoleChange={onRoleChange} />
      <div ref={contentRef} className="dashboard-content">
        <main className="main-content">
          <div ref={dashboardRef}>
            <OrganizerPanelTitle />
            <EventOverviewSection />
          </div>
          <div ref={participantsRef}>
            <EventOverviewSection />
          </div>
          <div ref={allIdeasRef}>
            <EventOverviewSection />
          </div>
          <div ref={capsulesRef}>
            <MemoryCapsuleArchiveSection />
          </div>
          <div ref={leaderboardRef}>
            <SharedLeaderboard teamScores={teamScores} getTotalScore={getTotalScore} />
          </div>
          <div ref={judgesRef}>
            <JudgeAccessPanelSection />
          </div>
          <div ref={settingsRef}>
            <SharedAnnouncementBoard 
              announcements={announcements}
              onAddAnnouncement={() => setIsAnnouncementModalOpen(true)}
              canEdit={true}
            />
            <ExportEventSummaryButton />
          </div>
        </main>
      </div>
      <AnnouncementModal
        isOpen={isAnnouncementModalOpen}
        onClose={() => setIsAnnouncementModalOpen(false)}
        onSave={onAddAnnouncement}
      />
      <Dock 
        items={dockItems}
        panelHeight={68}
        baseItemSize={50}
        magnification={70}
      />
    </div>
  )
}

export default OrganizerDashboard

