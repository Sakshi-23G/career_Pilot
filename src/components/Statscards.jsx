import { statsData } from '../data/stats'


const Statscards = () => {
  return (
    <>
  <div className="row g-3 row-cols-1 row-cols-sm-2 row-cols-lg-4 mb-4">
      {statsData.map(({ label, value, icon, color }) => (
        <div key={label} className="col">

      
          <div className="card border-0 shadow-sm h-100 hover-card">
            <div className="card-body d-flex align-items-center gap-3 p-3">


              <div
                className={`text-bg-${color} rounded-3 d-flex
                            align-items-center justify-content-center
                            flex-shrink-0`}
                style={{ width: 50, height: 50, fontSize: 22 }}
              >
                {icon}
              </div>

            
              <div>
           
                <p className="fs-3 fw-bold mb-0 lh-1">{value}</p>
                <p className="text-muted mb-0 small mt-1">{label}</p>
              </div>

            </div>
          </div>
        </div>
      ))}

    </div>
    </>
  )
}

export default Statscards