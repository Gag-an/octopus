import { useState } from 'react'
import GuestDashboard from './guestDashboard/GuestDashboard'
import ParticipantDashboard from './participantDashboard/ParticipantDashboard'
import OrganizerDashboard from './organizerDashboard/OrganizerDashboard'
import JudgeDashboard from './judgeDashboard/JudgeDashboard'
import './App.css'

function App() {
  const [currentRole, setCurrentRole] = useState('Guest')

  // Shared state for team scores across all dashboards
  const [teamScores, setTeamScores] = useState({
    1: null, // Team Innovators
    2: null, // Code Wizards
    3: null, // Team Code Black
    4: null, // Byte Squad
    5: null  // Hack Titans
  })

  // Shared state for announcements across all dashboards
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      message: 'Welcome to HackCapsule 2024! 👋',
      timeAgo: '2 hours ago',
      timestamp: Date.now() - 2 * 60 * 60 * 1000
    },
    {
      id: 2,
      message: 'Submissions close at 6 PM today',
      timeAgo: '5 hours ago',
      timestamp: Date.now() - 5 * 60 * 60 * 1000
    }
  ])

  const handleRoleChange = (role) => {
    setCurrentRole(role)
  }

  const handleSaveMarks = (teamId, scores) => {
    setTeamScores(prev => ({
      ...prev,
      [teamId]: scores
    }))
  }

  const getTotalScore = (scores) => {
    if (!scores) return 0
    return Object.values(scores).reduce((sum, score) => sum + score, 0)
  }

  const handleAddAnnouncement = (message) => {
    const newAnnouncement = {
      id: Date.now(),
      message: message,
      timeAgo: 'Just now',
      timestamp: Date.now()
    }
    setAnnouncements(prev => [newAnnouncement, ...prev])
    
    // Update time ago after a moment
    setTimeout(() => {
      setAnnouncements(prev => prev.map(ann => {
        if (ann.id === newAnnouncement.id) {
          const minutesAgo = Math.floor((Date.now() - ann.timestamp) / (60 * 1000))
          if (minutesAgo < 1) return { ...ann, timeAgo: 'Just now' }
          if (minutesAgo < 60) return { ...ann, timeAgo: `${minutesAgo} minute${minutesAgo > 1 ? 's' : ''} ago` }
          const hoursAgo = Math.floor(minutesAgo / 60)
          return { ...ann, timeAgo: `${hoursAgo} hour${hoursAgo > 1 ? 's' : ''} ago` }
        }
        return ann
      }))
    }, 60000) // Update after 1 minute
  }

  const renderDashboard = () => {
    switch (currentRole) {
      case 'Participant':
        return (
          <ParticipantDashboard 
            onRoleChange={handleRoleChange}
            teamScores={teamScores}
            getTotalScore={getTotalScore}
            announcements={announcements}
          />
        )
      case 'Organizer':
        return (
          <OrganizerDashboard 
            onRoleChange={handleRoleChange}
            teamScores={teamScores}
            getTotalScore={getTotalScore}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )
      case 'Judge':
        return (
          <JudgeDashboard 
            onRoleChange={handleRoleChange}
            teamScores={teamScores}
            onSaveMarks={handleSaveMarks}
            getTotalScore={getTotalScore}
          />
        )
      case 'Guest':
      default:
        return <GuestDashboard onRoleChange={handleRoleChange} />
    }
  }

  return renderDashboard()
}

export default App
