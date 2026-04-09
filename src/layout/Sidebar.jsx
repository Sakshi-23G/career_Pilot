import React from "react";
import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdWork,
  MdBarChart,
  MdPerson,
  MdSettings,
} from "react-icons/md";

const Sidebar = ({ collapsed ,mobileOpen, onMobileClose  }) => {
  const links = [
    { to: "/", label: "Dashboard", Icon: MdDashboard },
    { to: "/applications", label: "Applications", Icon: MdWork },
    { to: "/analytics", label: "Analytics", Icon: MdBarChart },
    { to: "/profile", label: "Profile", Icon: MdPerson },
    { to: "/settings", label: "Settings", Icon: MdSettings },
  ];
  return (
    <>
      <aside
        className={`sidebar bg-dark ${collapsed ? "collapsed" : ""}  ${mobileOpen ? 'mobile-open' : ''}`}
        data-bs-theme="dark"
      >
        <div
          className="d-flex align-items-center gap-2 px-3 border-bottom border-secondary flex-shrink-0"
          style={{ height: "var(--nav-h)" }}
        >
          <div
            className="rounded-2 d-flex align-items-center justify-content-center text-white flex-shrink-0"
            style={{
              width: 30,
              height: 30,
              background: "var(--brand)",
              fontSize: 14,
            }}
          >
            ✈
          </div>

          <span className="fw-bold text-white hide-on-collapse">
            CareerPilot
          </span>
        </div>
        <nav className="flex-grow-1 px-2 pt-2 overflow-auto">
             {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
             onClick={onMobileClose}
            className={({ isActive }) => `s-link ${isActive ? 'active' : ''}`}
            title={collapsed ? label : ''}
          >
            <Icon size={19} className="flex-shrink-0" />
            <span className="hide-when-collapse mx-3">{label}</span>
          </NavLink>
        ))}
        </nav>

              <div className="mt-auto px-3 py-2 border-top border-secondary">
        <small className="text-secondary hide-on-collapse" style={{ fontSize: 11 }}>
          CareerPilot v1.0
        </small>
      </div>
      </aside>
    </>
  );
};

export default Sidebar;
