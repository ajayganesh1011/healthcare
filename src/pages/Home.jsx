import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Video, Users, Database, Calendar, ChevronRight, Check, Phone } from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const features = [
    {
      icon: <Video className="text-primary" size={48} />,
      title: "Telemedicine Platform",
      description: "Connect with healthcare providers through secure video.",
      benefits: ["HD Video", "HIPAA-Compliant", "Digital Rx"]
    },
    {
      icon: <Users className="text-primary" size={48} />,
      title: "Patient Portals",
      description: "24/7 access to health information.",
      benefits: ["Records Access", "Messaging", "Meds Mgmt"]
    },
    {
      icon: <Database className="text-primary" size={48} />,
      title: "MIS Systems",
      description: "Comprehensive health records management.",
      benefits: ["EHR", "Analytics", "Interoperability"]
    },
    {
      icon: <Calendar className="text-primary" size={48} />,
      title: "Scheduling",
      description: "Modern booking system to reduce no-shows.",
      benefits: ["Self-Scheduling", "Reminders", "Real-Time"]
    }
  ];

  return (
    <div style={{ paddingTop: '70px' }}> {/* Padding for fixed navbar */}
      {/* Hero Section */}
      <section className="hero-section text-white py-5" style={{ background: 'linear-gradient(135deg, #0066cc 0%, #00a651 100%)' }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">Transform Healthcare Delivery</h1>
              <p className="lead mb-4">Comprehensive digital solutions for telemedicine, patient engagement, and management.</p>
              <div className="d-flex gap-3">
                <Link to="/booking" className="btn btn-light btn-lg text-primary fw-bold">
                  Book Appointment <ChevronRight size={20} />
                </Link>
                <Link to="/mis" className="btn btn-outline-light btn-lg">View Dashboard</Link>
              </div>
            </div>
            {/* Stat Cards (Simplified for brevity) */}
            <div className="col-lg-6 mt-5 mt-lg-0 text-center">
               <div className="bg-white bg-opacity-10 p-4 rounded-4 backdrop-blur">
                 <h2 className="fw-bold">Trusted by 50k+ Patients</h2>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Solutions</h2>
          </div>
          <div className="row g-4">
            {features.map((f, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm p-3">
                  <div className="card-body">
                    <div className="mb-3">{f.icon}</div>
                    <h4 className="card-title">{f.title}</h4>
                    <p className="text-muted">{f.description}</p>
                    <ul className="list-unstyled mt-3">
                      {f.benefits.map((b, j) => (
                        <li key={j} className="d-flex gap-2 mb-2">
                          <Check size={16} className="text-success mt-1"/> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>

    
  );
};

export default Home;