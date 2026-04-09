import { useState } from 'react'
import { MdDarkMode, MdNotifications,
         MdSecurity, MdDownload, MdDelete } from 'react-icons/md'

const Settings = () => {
  const [settings, setSettings] = useState({
    darkMode:      false,
    emailNotifs:   true,
    appReminders:  true,
    weeklyReport:  false,
    twoFactor:     false,
    publicProfile: true,
  })

  const toggle = key => setSettings(p => ({ ...p, [key]: !p[key] }))

  const Toggle = ({ field }) => (
    <div className="form-check form-switch mb-0">
      <input
        className="form-check-input"
        type="checkbox"
        role="switch"
        checked={settings[field]}
        onChange={() => toggle(field)}
        style={{ cursor:'pointer', width:44, height:24 }}
      />
    </div>
  )

  const SettingRow = ({ icon, title, desc, field }) => (
    <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
      <div className="d-flex align-items-center gap-3">
        <div
          className="rounded-2 d-flex align-items-center justify-content-center
                     text-white flex-shrink-0"
          style={{ width:36, height:36, background:'var(--brand)', fontSize:18 }}
        >
          {icon}
        </div>
        <div>
          <p className="mb-0 fw-medium small">{title}</p>
          <p className="mb-0 text-muted" style={{ fontSize:12 }}>{desc}</p>
        </div>
      </div>
      <Toggle field={field}/>
    </div>
  )
  return (
    <>
     <div>

      {/* Header */}
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Settings</h4>
        <p className="text-muted mb-0 small">Manage your preferences and account settings.</p>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">

          {/* Appearance */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                <MdDarkMode size={18}/> Appearance
              </h6>
              <SettingRow icon={<MdDarkMode size={18}/>}
                title="Dark Mode" desc="Switch between light and dark theme"
                field="darkMode"/>
              <div className="pt-2">
                <p className="small text-muted mb-0">
                  Current theme: <span className="fw-semibold">
                    {settings.darkMode ? 'Dark' : 'Light'}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                <MdNotifications size={18}/> Notifications
              </h6>
              <SettingRow icon={<MdNotifications size={18}/>}
                title="Email Notifications" desc="Receive updates via email"
                field="emailNotifs"/>
              <SettingRow icon={<MdNotifications size={18}/>}
                title="Application Reminders" desc="Get reminded to follow up"
                field="appReminders"/>
              <SettingRow icon={<MdNotifications size={18}/>}
                title="Weekly Report" desc="Summary of your job search activity"
                field="weeklyReport"/>
            </div>
          </div>

          {/* Security */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                <MdSecurity size={18}/> Security & Privacy
              </h6>
              <SettingRow icon={<MdSecurity size={18}/>}
                title="Two-Factor Authentication" desc="Add extra layer of security"
                field="twoFactor"/>
              <SettingRow icon={<MdSecurity size={18}/>}
                title="Public Profile" desc="Allow others to view your profile"
                field="publicProfile"/>
            </div>
          </div>

          {/* Data */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                <MdDownload size={18}/> Data Management
              </h6>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-0 fw-medium small">Export All Data</p>
                    <p className="mb-0 text-muted" style={{ fontSize:12 }}>
                      Download all your applications as CSV
                    </p>
                  </div>
                  <button className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1">
                    <MdDownload size={15}/> Export
                  </button>
                </div>
                <hr className="my-0"/>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-0 fw-medium small text-danger">Delete Account</p>
                    <p className="mb-0 text-muted" style={{ fontSize:12 }}>
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <button className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1">
                    <MdDelete size={15}/> Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right sidebar */}
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 text-center">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center
                           text-white fw-bold mx-auto mb-3"
                style={{ width:70, height:70, fontSize:24, background:'var(--brand)' }}
              >
                SG
              </div>
              <h6 className="fw-bold mb-1">Sakshi Gupta</h6>
              <p className="text-muted small mb-3">sakshi.gupta@gmail.com</p>
              <hr/>
              <div className="text-start">
                <p className="small fw-semibold mb-2">Active Settings</p>
                {Object.entries(settings).map(([key, val]) => (
                  <div key={key} className="d-flex justify-content-between mb-2">
                    <span className="small text-muted text-capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className={`badge ${val ? 'text-bg-success' : 'text-bg-secondary'}`}>
                      {val ? 'On' : 'Off'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
  )
}

export default Settings