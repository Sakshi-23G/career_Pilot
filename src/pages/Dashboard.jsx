import StatsCards   from '../components/Statscards'
import Charts      from '../components/Chart'
import RecentTable from '../components/RecentTable'

const Dashboard = () => {
  return (
    <>
     <div>

   
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Dashboard</h4>
        <p className="text-muted mb-0">
          Welcome back, sakshi. Here's your job search overview.
        </p>
      </div>


      <StatsCards />

 
      <Charts />

     
      <RecentTable />

    </div>
    
    </>
  )
}

export default Dashboard