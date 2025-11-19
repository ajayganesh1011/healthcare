import React from 'react';
import { Activity, Calendar, FileText, Video, PlusCircle, User } from 'lucide-react';
import '../styles/Dashboard.css';

const PatientPortal = ({ user }) => {
    const healthStats = [
        { label: 'Blood Pressure', value: '120/80', icon: <Activity size={20} className="text-danger" />, status: 'Normal' },
        { label: 'Heart Rate', value: '72 bpm', icon: <Activity size={20} className="text-danger" />, status: 'Normal' },
    ];

    return (
        <div className="container py-5 mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Patient Portal</h2>
                    <p className="text-muted">Welcome back, {user?.name}</p>
                </div>
                <button className="btn btn-primary">
                    <PlusCircle size={18} className="me-2" /> New Request
                </button>
            </div>
            {/* Health Stats Row */}
            <div className="row g-3 mb-5">
                {healthStats.map((stat, idx) => (
                    <div key={idx} className="col-md-3">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body">
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">{stat.label}</span>
                                    {stat.icon}
                                </div>
                                <h3 className="fw-bold mb-1">{stat.value}</h3>
                                <span className="badge bg-light text-dark">{stat.status}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                {/* Recent Documents */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-0 py-3">
                            <h5 className="mb-0 fw-bold">Medical Records & Lab Results</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="list-group list-group-flush">
                                {[1, 2, 3].map((item) => (
                                    <div key={item} className="list-group-item p-3 d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-light p-2 rounded">
                                                <FileText size={20} className="text-primary" />
                                            </div>
                                            <div>
                                                <h6 className="mb-0 fw-semibold">Complete Blood Count (CBC)</h6>
                                                <small className="text-muted">Dr. Sarah Wilson • Oct 15, 2024</small>
                                            </div>
                                        </div>
                                        <button className="btn btn-sm btn-outline-primary">Download</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Upcoming Appointments Sidebar */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm bg-primary text-white">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">Upcoming Care</h5>
                            <div className="bg-white bg-opacity-10 p-3 rounded mb-3">
                                <div className="d-flex gap-2 mb-2">
                                    <Calendar size={18} />
                                    <span className="fw-semibold">Tomorrow, 10:00 AM</span>
                                </div>
                                <p className="mb-1">General Checkup</p>
                                <small className="opacity-75">Dr. Emily Chen</small>
                            </div>
                            <div className="bg-white bg-opacity-10 p-3 rounded">
                                <div className="d-flex gap-2 mb-2">
                                    <Video size={18} />
                                    <span className="fw-semibold">Nov 02, 2:30 PM</span>
                                </div>
                                <p className="mb-1">Telemedicine Follow-up</p>
                                <small className="opacity-75">Dr. Michael Ross</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientPortal;