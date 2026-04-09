import React from 'react'
import { useState } from 'react'
import {
  ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { donutData } from '../data/stats'

const COLORS = ['#6366f1', '#f59e0b', '#22c55e', '#ef4444']

const data6 = [
  { month: 'Jul', apps: 4  },
  { month: 'Aug', apps: 7  },
  { month: 'Sep', apps: 5  },
  { month: 'Oct', apps: 9  },
  { month: 'Nov', apps: 12 },
  { month: 'Dec', apps: 8  },
]

const data12 = [
  { month: 'Jan', apps: 2  },
  { month: 'Feb', apps: 3  },
  { month: 'Mar', apps: 4  },
  { month: 'Apr', apps: 6  },
  { month: 'May', apps: 5  },
  { month: 'Jun', apps: 8  },
  { month: 'Jul', apps: 4  },
  { month: 'Aug', apps: 7  },
  { month: 'Sep', apps: 5  },
  { month: 'Oct', apps: 9  },
  { month: 'Nov', apps: 12 },
  { month: 'Dec', apps: 8  },
]



const Chart = () => {
    const [range, setRange] = useState('6')

   const chartData = range === '6' ? data6 : data12
  return (
    <>
     <div className="row g-3 mb-4">


      <div className="col-12 col-md-5">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body">
            <h6 className="fw-semibold mb-3">Application Status</h6>

         
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"      
                  cy="50%"       
                  innerRadius={60} 
                  outerRadius={90} 
                  dataKey="value"
                >
             
                  {donutData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

     
      <div className="col-12 col-md-7">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body">

            <div className="d-flex justify-content-between
                            align-items-center flex-wrap gap-2 mb-3">
              <h6 className="fw-semibold mb-0">Monthly Applications</h6>

         
              <div className="btn-group btn-group-sm">
                <button
                  className={`btn ${
                    range === '6'
                      ? 'btn-primary'
                      : 'btn-outline-secondary'
                  }`}
                  onClick={() => setRange('6')}
                >
                  6 months
                </button>
                <button
                  className={`btn ${
                    range === '12'
                      ? 'btn-primary'
                      : 'btn-outline-secondary'
                  }`}
                  onClick={() => setRange('12')}
                >
                  12 months
                </button>
              </div>
            </div>

       
            <div style={{ overflowX: 'hidden' }}>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={chartData}
                
                  margin={{ top: 0, right: 10, left: -20, bottom: 0 }}
                >
                
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

          
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                    angle={range === '12' ? -45 : 0}
                    textAnchor={range === '12' ? 'end' : 'middle'}
                    height={range === '12' ? 45 : 25}
                  />

                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />

             
                  <Bar
                    dataKey="apps"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>
      </div>

    </div>
    
    </>
  )
}

export default Chart