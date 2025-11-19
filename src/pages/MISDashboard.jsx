import React from 'react';
import { DollarSign, Users, Calendar, BarChart2, PlusCircle, ArrowUp } from 'lucide-react';
import '../styles/Dashboard.css';

// Define mock data for the dashboard
const statsData = [
  { 
    title: 'Total Revenue', 
    value: '$85,200', 
    icon: <DollarSign size={24} />, 
    change: '+12%', 
    color: 'text-success' 
  },
  { 
    title: 'New Patients', 
    value: '450', 
    icon: <Users size={24} />, 
    change: '+5%', 
    color: 'text-primary' 
  },
  { 
    title: 'Appointments', 
    value: '1,890', 
    icon: <Calendar size={24} />, 
    change: '+8%', 
    color: 'text-warning' 
  },
  { 
    title: 'Usage Rate', 
    value: '78%', 
    icon: <BarChart2 size={24} />, 
    change: '+3%', 
    color: 'text-info' 
  },
];

const recentActivity = [
  { id: 'REC001', action: 'New Patient Registration', user: 'Dr. Smith', date: '2025-11-18', status: 'Completed' },
  { id: 'REC002', action: 'Appointment Rescheduled', user: 'Admin Jane', date: '2025-11-18', status: 'Pending' },
  { id: 'REC003', action: 'System Backup Initiated', user: 'IT Support', date: '2025-11-17', status: 'Completed' },
  { id: 'REC004', action: 'MIS Report Generated', user: 'Analyst Bob', date: '2025-11-16', status: 'Completed' },
];

const MISDashboard = () => {
  // Simple functional component for a Stat Card
  const StatCard = ({ title, value, icon, change, color }) => (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="card stat-card shadow-sm h-100 p-3 fade-in">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <p className="text-uppercase text-muted small mb-1">{title}</p>
              <h4 className="mb-0 fw-bold">{value}</h4>
            </div>
            <div className={`p-2 rounded-circle ${color.replace('text-', 'bg-')} bg-opacity-10`}>
              {React.cloneElement(icon, { className: color })}
            </div>
          </div>
          <div className="mt-3 small d-flex align-items-center">
            <ArrowUp size={16} className={`${color} me-1`} />
            <span className={`${color} fw-bold me-1`}>{change}</span> 
            <span className="text-muted">since last month</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container-fluid py-5" style={{ paddingTop: '100px' }}>
        
      {/* Dashboard Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Management Information System (MIS)</h2>
        <button className="btn btn-primary-custom d-flex align-items-center">
          <PlusCircle size={18} className="me-2"/> Generate Report
        </button>
      </div>

      <hr/>

      {/* Row 1: KPI Statistics */}
      <div className="row mt-4">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Row 2: Charts and Activity */}
      <div className="row">
        
        {/* Mock Chart Placeholder */}
        <div className="col-lg-7 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Patient Demographics (Mock Chart)</div>
            <div className="card-body d-flex justify-content-center align-items-center" style={{ minHeight: '300px' }}>
              <p className="text-muted">Chart </p>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="col-lg-5 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Recent System Activity</div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Action</th>
                      <th>User</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.map((activity) => (
                      <tr key={activity.id}>
                        <td>{activity.id}</td>
                        <td>{activity.action}</td>
                        <td>{activity.user}</td>
                        <td>
                          <span className={`badge ${
                            activity.status === 'Completed' ? 'badge-soft-success' : 'badge-soft-warning'
                          }`}>
                            {activity.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MISDashboard;