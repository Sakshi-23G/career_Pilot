import React from 'react'
import Sidebar from './Sidebar'
import Navbar  from './Navbar'

const Mainlayout = ({ children, collapsed, mobileOpen, dark, onToggleSidebar, onToggleDark ,  onMobileClose, }) => {
  return (
    <>
     <div>

    
      <div
        className={`sidebar-backdrop ${mobileOpen ? 'show' : ''}`}
        onClick={onMobileClose}
      />

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onMobileClose={onMobileClose}
      />

      <Navbar
        collapsed={collapsed}
        dark={dark}
        onToggleSidebar={onToggleSidebar}
        onToggleDark={onToggleDark}
      />

      <main className={`page ${collapsed ? 'collapsed' : ''}`}>
        {children}
      </main>

    </div>
     </>
  )
}

export default Mainlayout