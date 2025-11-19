import React, { useState } from 'react';
import { User, Check, Calendar } from 'lucide-react';
import '../styles/Dashboard.css';

const Booking = () => {
  const [step, setStep] = useState(1);
const [selectedDate, setSelectedDate] = useState('');

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white p-4">
              <h3 className="mb-0 fw-bold">Schedule Appointment</h3>
              <p className="mb-0 opacity-75">Step {step} of 3</p>
            </div>
            <div className="card-body p-4 p-md-5">
              {step === 1 && (
                <div className="fade-in">
                  <h5 className="fw-bold mb-4">Select Department & Doctor</h5>
                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <select className="form-select p-3">
                      <option>General Medicine</option>
                      <option>Cardiology</option>
                      <option>Pediatrics</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Doctor</label>
                    <div className="d-grid gap-3">
                      {['Dr. Sarah Wilson', 'Dr. Michael Ross', 'Dr. Emily Chen'].map((doc, i) => (
                        <div key={i} className="form-check card p-3 border hover-bg-light">
                          <input className="form-check-input" type="radio" name="doctor" id={`doc${i}`} />
                          <label className="form-check-label w-100 stretched-link" htmlFor={`doc${i}`}>
                            <div className="d-flex align-items-center gap-3">
                              <div className="bg-primary bg-opacity-10 p-2 rounded-circle text-primary">
                                <User size={24} />
                              </div>
                              <div>
                                <h6 className="mb-0 fw-bold">{doc}</h6>
                                <small className="text-muted">Available Today</small>
                              </div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="btn btn-primary-custom w-100" onClick={() => setStep(2)}>Continue</button>
                </div>
              )}

              {step === 2 && (
                <div className="fade-in">
                  <h5 className="fw-bold mb-4">Choose Date & Time</h5>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label">Date</label>
                      <input type="date" className="form-control p-3" onChange={(e) => setSelectedDate(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Time Slot</label>
                      <div className="d-flex flex-wrap gap-2">
                        {['09:00 AM', '10:30 AM', '02:00 PM', '04:15 PM'].map((time) => (
                          <button key={time} className="btn btn-outline-primary btn-sm flex-grow-1">{time}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <button className="btn btn-light flex-grow-1" onClick={() => setStep(1)}>Back</button>
                    <button className="btn btn-primary-custom flex-grow-1" onClick={() => setStep(3)}>Review</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center fade-in py-4">
                  <div className="mb-4 text-success">
                    <Check size={64} />
                  </div>
                  <h3 className="fw-bold mb-3">Confirm Booking?</h3>
                  <p className="text-muted mb-4">
                    Appointment with Dr. Sarah Wilson<br/>
                    On {selectedDate || 'Selected Date'} at 10:30 AM
                  </p>
                  <div className="d-flex gap-3 justify-content-center">
                     <button className="btn btn-light" onClick={() => setStep(2)}>Modify</button>
                     <button className="btn btn-success px-5" onClick={() => alert('Booking Confirmed!')}>Confirm</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;