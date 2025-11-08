import BubbleMenu from '../components/BubbleMenu'
import Logo from '../components/Logo'
import './Header.css'

function Header({ onRoleChange }) {
  const currentRole = 'Judge'

  const handleRoleClick = (role) => {
    if (onRoleChange && role !== currentRole) {
      onRoleChange(role)
    }
  }

  const handleLogout = () => {
    console.log('Logging out')
    // Add your logout logic here
  }

  const menuItems = [
    {
      label: 'Guest',
      ariaLabel: 'Guest',
      rotation: -8,
      hoverStyles: { bgColor: '#9c27b0', textColor: '#ffffff' },
      onClick: () => handleRoleClick('Guest')
    },
    {
      label: 'Participant',
      ariaLabel: 'Participant',
      rotation: 8,
      hoverStyles: { bgColor: '#8bc34a', textColor: '#ffffff' },
      onClick: () => handleRoleClick('Participant')
    },
    {
      label: 'Organizer',
      ariaLabel: 'Organizer',
      rotation: 8,
      hoverStyles: { bgColor: '#ff9800', textColor: '#ffffff' },
      onClick: () => handleRoleClick('Organizer')
    },
    {
      label: 'Judge',
      ariaLabel: 'Judge',
      rotation: -8,
      hoverStyles: { bgColor: '#2196f3', textColor: '#ffffff' },
      onClick: () => handleRoleClick('Judge')
    },
    {
      label: 'Logout',
      ariaLabel: 'Logout',
      rotation: 8,
      hoverStyles: { bgColor: '#f44336', textColor: '#ffffff' },
      onClick: handleLogout
    }
  ]

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <Logo />
      </div>
      <div className="header-right">
        <button className="judge-badge">Judge</button>
        <div className="user-avatar">JD</div>
        <div className="bubble-menu-wrapper">
          <BubbleMenu
            items={menuItems}
            menuAriaLabel="Toggle role menu"
            menuBg="#2196f3"
            menuContentColor="#ffffff"
            useFixedPosition={true}
            animationEase="back.out(1.5)"
            animationDuration={0.5}
            staggerDelay={0.12}
          />
        </div>
      </div>
    </header>
  )
}

export default Header

