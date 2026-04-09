import React from 'react'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, LineChart, Line,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const monthlyData = [
  { month:'Jul', applied:4,  interviews:1, offers:0 },
  { month:'Aug', applied:7,  interviews:2, offers:1 },
  { month:'Sep', applied:5,  interviews:2, offers:0 },
  { month:'Oct', applied:9,  interviews:3, offers:1 },
  { month:'Nov', applied:12, interviews:4, offers:2 },
  { month:'Dec', applied:8,  interviews:3, offers:1 },
]


const statusData = [
  { name:'Applied',    value:24, color:'#6366f1' },
  { name:'Interviews', value:8,  color:'#f59e0b' },
  { name:'Offers',     value:3,  color:'#22c55e' },
  { name:'Rejected',   value:6,  color:'#ef4444' },
]
const topCompanies = [
  { company:'Google',    apps:5 },
  { company:'Meta',      apps:4 },
  { company:'Stripe',    apps:3 },
  { company:'Vercel',    apps:3 },
  { company:'Airbnb',    apps:2 },
]

const total       = 24
const interviews  = 8
const offers      = 3
const rejected    = 6
const responseRate    = Math.round(((interviews + offers + rejected) / total) * 100)
const interviewRate   = Math.round((interviews / total) * 100)
const offerRate       = Math.round((offers / interviews) * 100)
const successRate     = Math.round((offers / total) * 100)

function MetricCard({ label, value, suffix = '%', color = 'primary', sub }) {
  return (
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm h-100 hover-card">
        <div className="card-body p-3">
          <p className="text-muted small mb-2">{label}</p>
          <p className={`fw-bold mb-0 text-${color}`} style={{ fontSize: 28 }}>
            {value}{suffix}
          </p>
          {sub && <p className="text-muted mb-0 mt-1" style={{ fontSize: 12 }}>{sub}</p>}
        </div>
      </div>
    </div>
  )
}

const Analytics = () => {
  return (
    <>
    <div>
     <div className="mb-4">
        <h4 className="fw-bold mb-1">Analytics</h4>
        <p className="text-muted mb-0">Insights into your job search performance.</p>
      </div>

      <div className="row g-3 mb-4">
        <MetricCard
          label="Response Rate"
          value={responseRate}
          color="primary"
          sub="Companies that responded"
        />
        <MetricCard
          label="Interview Rate"
          value={interviewRate}
          color="warning"
          sub="Applications → Interview"
        />
        <MetricCard
          label="Offer Rate"
          value={offerRate}
          color="success"
          sub="Interviews → Offer"
        />
        <MetricCard
          label="Success Rate"
          value={successRate}
          color="danger"
          sub="Applications → Offer"
        />
      </div>

      <div className="row g-3 mb-4">

        <div className="col-12 col-md-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-1">Monthly Trend</h6>
              <p className="text-muted small mb-3">Applications, interviews and offers over time</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart
                  data={monthlyData}
                  margin={{ top:0, right:10, left:-20, bottom:0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize:11 }} />
                  <YAxis tick={{ fontSize:11 }} />
                  <Tooltip />
                  <Legend />
            
                  <Line type="monotone" dataKey="applied"    stroke="#6366f1" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="interviews" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="offers"     stroke="#22c55e" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-1">Status Breakdown</h6>
              <p className="text-muted small mb-3">Distribution of all applications</p>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%" cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${Math.round(percent * 100)}%`
                    }
                    labelLine={false}
                  >
                    {statusData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

    
      <div className="row g-3">

        <div className="col-12 col-md-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-1">Applications vs Interviews</h6>
              <p className="text-muted small mb-3">Side by side monthly comparison</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={monthlyData}
                  margin={{ top:0, right:10, left:-20, bottom:0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize:11 }} />
                  <YAxis tick={{ fontSize:11 }} />
                  <Tooltip />
                  <Legend />
                
                  <Bar dataKey="applied"    fill="#6366f1" radius={[4,4,0,0]} barSize={14} />
                  <Bar dataKey="interviews" fill="#f59e0b" radius={[4,4,0,0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-1">Top Companies</h6>
              <p className="text-muted small mb-3">Most applications sent to</p>

           
              {topCompanies.map((c, i) => {
                const max = topCompanies[0].apps
                const pct = Math.round((c.apps / max) * 100)
                return (
                  <div key={c.company} className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="small fw-medium">{c.company}</span>
                      <span className="small text-muted">{c.apps} apps</span>
                    </div>
                
                    <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                      <div
                        className={`progress-bar ${i === 0 ? 'bg-primary' : i === 1 ? 'bg-warning' : 'bg-secondary'}`}
                        style={{ width: `${pct}%`, borderRadius: 4 }}
                      />
                    </div>
                  </div>
                )
              })}

            </div>
          </div>
        </div>

      </div>

    </div>
    </>
  )
}

export default Analytics