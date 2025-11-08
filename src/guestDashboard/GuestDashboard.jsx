import { useRef } from 'react'
import Header from './Header'
import Dock from '../components/Dock'
import WelcomeSection from './WelcomeSection'
import IdeaBoardPreviewSection from './IdeaBoardPreviewSection'
import MemoryCapsuleGallerySection from './MemoryCapsuleGallerySection'
import PopularTagsSection from './PopularTagsSection'
import CallToActionButton from './CallToActionButton'
import './GuestDashboard.css'

function GuestDashboard({ onRoleChange }) {
  const homeRef = useRef(null)
  const capsulesRef = useRef(null)
  const profileRef = useRef(null)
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

  const dockItems = [
    { icon: <span style={{ fontSize: '18px' }}>🏠</span>, label: 'Home', onClick: () => scrollToSection(homeRef) },
    { icon: <span style={{ fontSize: '18px' }}>📦</span>, label: 'Capsules', onClick: () => scrollToSection(capsulesRef) },
    { icon: <span style={{ fontSize: '18px' }}>👤</span>, label: 'Profile', onClick: () => scrollToSection(profileRef) },
    { icon: <span style={{ fontSize: '18px' }}>⚙️</span>, label: 'Settings', onClick: () => scrollToSection(settingsRef) },
  ]

  return (
    <div className="guest-dashboard">
      <Header onRoleChange={onRoleChange} />
      <div ref={contentRef} className="dashboard-content">
        <main className="main-content">
          <div ref={homeRef}>
            <WelcomeSection />
          </div>
          <IdeaBoardPreviewSection />
          <div ref={capsulesRef}>
            <MemoryCapsuleGallerySection />
          </div>
          <div ref={profileRef}>
            <PopularTagsSection />
          </div>
          <div ref={settingsRef}>
            <CallToActionButton />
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

export default GuestDashboard

