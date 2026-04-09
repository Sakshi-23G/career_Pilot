import React from 'react'
import { MdMenu, MdDarkMode, MdLightMode, MdNotifications } from 'react-icons/md'
const Navbar = ({ collapsed, dark, onToggleSidebar, onToggleDark }) => {
  return (
    <><header className={`top-bar bg-body border-bottom gap-2 px-3 ${collapsed ? 'collapsed' : ''}`}>


      <button className="btn btn-sm text-body" onClick={onToggleSidebar}>
        <MdMenu size={22} />
      </button>

      <div className="ms-auto  d-flex align-items-center gap-2" />

      <button className="btn btn-sm btn-outline-secondary" onClick={onToggleDark}>
        {dark ? <MdLightMode size={17} /> : <MdDarkMode size={17} />}
      </button>

      <button className="btn btn-sm btn-outline-secondary position-relative">
        <MdNotifications size={17} />
    
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          style={{ fontSize: 9 , padding: '2px 5px'}}>
          3
        </span>
      </button>

   
      <div
        className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
        style={{ width: 34, height: 34, background: 'var(--brand)', fontSize: 12, cursor: 'pointer' }}
      >
        SG
      </div>

    </header></>
  )
}

export default Navbar