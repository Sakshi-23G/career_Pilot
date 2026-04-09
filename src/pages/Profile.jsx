import { useState } from 'react'
import { MdEdit, MdSave, MdPerson,
         MdEmail, MdLink, MdLocationOn, MdWork } from 'react-icons/md'

     const initialProfile = {
  name:     'Sakshi Gupta',
  email:    'sakshi.gupta@gmail.com',
  location: 'Mumbai, India',
  title:    'Frontend Developer',
  bio:      'Passionate frontend developer from Mumbai with experience building modern web applications using React and JavaScript. Currently seeking full-time opportunities.',
  resume:   'https://resume.sakshigupta.com',
  linkedin: 'https://www.linkedin.com/in/sakshi2346',
  github:   'https://github.com/Sakshi-23G',
  skills:   ['React', 'JavaScript', 'Bootstrap', 'CSS', 'Git', 'REST APIs'],
  looking:  'Full-time',
  salary:   '₹8,00,000 - ₹12,00,000',
  remote:   'Remote only',
}
const Profile = () => {
    const [profile,  setProfile]  = useState(initialProfile)
  const [editing,  setEditing]  = useState(false)
  const [form,     setForm]     = useState(initialProfile)
  const [newSkill, setNewSkill] = useState('')

  const handleEdit   = () => { setForm(profile); setEditing(true) }
  const handleCancel = () => { setEditing(false) }
  const handleSave   = () => { setProfile(form); setEditing(false) }
  const onChange     = e  => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const addSkill = () => {
    if (!newSkill.trim()) return
    setForm(p => ({ ...p, skills: [...p.skills, newSkill.trim()] }))
    setNewSkill('')
  }

  const removeSkill = i =>
    setForm(p => ({ ...p, skills: p.skills.filter((_, idx) => idx !== i) }))

  const data = editing ? form : profile
  return (
    <> 
 <div>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold mb-1">Profile</h4>
          <p className="text-muted mb-0 small">Manage your personal and career information.</p>
        </div>
        {!editing ? (
          <button className="btn btn-primary d-flex align-items-center gap-1" onClick={handleEdit}>
            <MdEdit size={17}/> Edit Profile
          </button>
        ) : (
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary" onClick={handleCancel}>Cancel</button>
            <button className="btn btn-success d-flex align-items-center gap-1" onClick={handleSave}>
              <MdSave size={17}/> Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="row g-4">

        {/* Left column */}
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center p-4">

              {/* Avatar — initials from name */}
              <div
                className="rounded-circle d-flex align-items-center justify-content-center
                           text-white fw-bold mx-auto mb-3"
                style={{ width:90, height:90, fontSize:32, background:'var(--brand)' }}
              >
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>

              {editing ? (
                <input name="name" className="form-control text-center fw-bold mb-2"
                  value={form.name} onChange={onChange}/>
              ) : (
                <h5 className="fw-bold mb-1">{profile.name}</h5>
              )}

              {editing ? (
                <input name="title" className="form-control text-center text-muted mb-3"
                  value={form.title} onChange={onChange}/>
              ) : (
                <p className="text-muted mb-3">{profile.title}</p>
              )}

              <hr/>

              {[
                { icon:<MdEmail size={16}/>,      label: profile.email    },
                { icon:<MdLocationOn size={16}/>,  label: profile.location },
                { icon:<MdWork size={16}/>,        label: profile.looking  },
              ].map((row, i) => (
                <div key={i} className="d-flex align-items-center gap-2 mb-2 text-muted small">
                  {row.icon}<span>{row.label}</span>
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-12 col-md-8">
          <div className="d-flex flex-column gap-4">

            {/* Bio */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <MdPerson size={18}/> About Me
                </h6>
                {editing ? (
                  <textarea name="bio" className="form-control" rows={3}
                    value={form.bio} onChange={onChange}/>
                ) : (
                  <p className="text-muted mb-0 small">{profile.bio}</p>
                )}
              </div>
            </div>

            {/* Links */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <MdLink size={18}/> Links
                </h6>
                <div className="row g-3">
                  {[
                    { name:'resume',   label:'Resume URL' },
                    { name:'linkedin', label:'LinkedIn'    },
                    { name:'github',   label:'GitHub'      },
                  ].map(f => (
                    <div key={f.name} className="col-12">
                      <label className="form-label small fw-semibold text-muted">{f.label}</label>
                      {editing ? (
                        <input name={f.name} className="form-control form-control-sm"
                          value={form[f.name]} onChange={onChange}/>
                      ) : (
                        <a href={profile[f.name]} target="_blank" rel="noreferrer"
                          className="d-block small text-primary text-decoration-none">
                          {profile[f.name]}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h6 className="fw-semibold mb-3">Skills</h6>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {data.skills.map((skill, i) => (
                    <span key={i} className="badge text-bg-primary d-flex align-items-center gap-1"
                      style={{ fontSize:13, padding:'6px 10px' }}>
                      {skill}
                      {editing && (
                        <span style={{ cursor:'pointer', marginLeft:4 }}
                          onClick={() => removeSkill(i)}>×</span>
                      )}
                    </span>
                  ))}
                </div>
                {editing && (
                  <div className="input-group input-group-sm" style={{ maxWidth:280 }}>
                    <input type="text" className="form-control"
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addSkill()}/>
                    <button className="btn btn-primary" onClick={addSkill}>Add</button>
                  </div>
                )}
              </div>
            </div>

            {/* Career Preferences */}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h6 className="fw-semibold mb-3">Career Preferences</h6>
                <div className="row g-3">
                  {[
                    { name:'looking', label:'Looking For',     options:['Full-time','Part-time','Contract','Internship'] },
                    { name:'remote',  label:'Work Preference', options:['Remote only','Hybrid','On-site','No preference'] },
                    { name:'salary',  label:'Expected Salary', options:null },
                  ].map(f => (
                    <div key={f.name} className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">{f.label}</label>
                      {editing ? (
                        f.options ? (
                          <select name={f.name} className="form-select form-select-sm"
                            value={form[f.name]} onChange={onChange}>
                            {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        ) : (
                          <input name={f.name} className="form-control form-control-sm"
                            value={form[f.name]} onChange={onChange}/>
                        )
                      ) : (
                        <p className="mb-0 small fw-medium">{profile[f.name]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Profile