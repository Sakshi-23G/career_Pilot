import React from 'react'
import { recentApps, badgeColor } from '../data/stats'

const RecentTable = () => {
  return (
    <>
     <div className="card border-0 shadow-sm">
      <div className="card-body">

    
        <div className="d-flex justify-content-between
                        align-items-center mb-3">
          <h6 className="fw-semibold mb-0">Recent Applications</h6>
          <button className="btn btn-sm btn-outline-primary">
            View All
          </button>
        </div>

     
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">

            <thead className="table-light">
         
              <tr className="small text-muted text-uppercase">
                <th className="fw-semibold">Company</th>
                <th className="fw-semibold">Role</th>
                <th className="fw-semibold">Status</th>
                <th className="fw-semibold">Date</th>
              </tr>
            </thead>

            <tbody>
            
              {recentApps.map((app) => (
                <tr key={app.id}>
                  <td className="fw-medium">{app.company}</td>
                  <td className="text-muted small">{app.role}</td>
                  <td>
                    <span
                      className={`badge text-bg-${badgeColor[app.status]}`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="text-muted small">{app.date}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
    
    </>
  )
}

export default RecentTable