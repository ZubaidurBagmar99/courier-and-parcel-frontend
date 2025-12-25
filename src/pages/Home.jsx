import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>



<div style={{ fontFamily: "'Poppins', sans-serif", color: '#2d3436' }}>
      
      {/* 1. NAVBAR */}
      

      {/* 2. HERO SECTION */}
      <section id="home" className="py-5" style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)' }}>
        <div className="container py-lg-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill mb-3 fw-bold">
                <i className="fas fa-bolt me-2"></i> Fastest Delivery Network
              </span>
              <h1 className="display-3 fw-bold mb-4">
                Smart Logistics for <span className="text-danger">Modern Business</span>
              </h1>
              <p className="lead text-muted mb-5">
                Streamline your supply chain with our AI-powered parcel management system. 
                Real-time tracking, automated dispatching, and global reach.
              </p>
              
              {/* Tracking Box Overlay */}
              <div className="bg-white p-2 rounded-4 shadow-lg border d-flex">
                <input type="text" className="form-control border-0 py-3 ps-4" placeholder="Enter Tracking ID..." />
                <button className="btn btn-danger rounded-3 px-4 fw-bold shadow">Track Now</button>
              </div>
              <div className="mt-4 d-flex gap-4 text-muted small">
                <span><i className="fas fa-check-circle text-success me-1"></i> 24/7 Support</span>
                <span><i className="fas fa-check-circle text-success me-1"></i> Global Coverage</span>
              </div>
            </div>
            <div className="col-lg-6 text-center position-relative">
               <img 
                 src="https://img.freepik.com/free-vector/delivery-staff-riders-with-masks_23-2148497050.jpg" 
                 alt="Logistics" 
                 className="img-fluid rounded-5 shadow-sm" 
               />
               {/* Floating Stats Card */}
               <div className="position-absolute bg-white p-3 rounded-4 shadow-lg d-none d-md-block" style={{ top: '10%', right: '0', width: '180px' }}>
                  <h4 className="fw-bold text-danger mb-0">99.9%</h4>
                  <p className="small text-muted mb-0">On-time Delivery</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KEY FEATURES */}
      <section id="features" className="py-5 bg-white">
        <div className="container py-5 text-center">
          <h2 className="display-5 fw-bold mb-5">Our Core Solutions</h2>
          <div className="row g-4">
            {[
              { title: 'Fleet Management', icon: 'fa-truck', desc: 'Real-time GPS tracking for your entire vehicle fleet.' },
              { title: 'Warehouse Ops', icon: 'fa-warehouse', desc: 'Automated inventory and storage management system.' },
              { title: 'Smart Dispatch', icon: 'fa-route', desc: 'AI route optimization to save fuel and time.' },
              { title: 'Last Mile Delivery', icon: 'fa-box', desc: 'Reliable delivery straight to your customer\'s doorstep.' }
            ].map((feature, i) => (
              <div className="col-md-3" key={i}>
                <div className="p-4 rounded-4 border h-100 feature-hover">
                  <div className="bg-danger-subtle text-danger rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                    <i className={`fas ${feature.icon} fs-3`}></i>
                  </div>
                  <h5 className="fw-bold">{feature.title}</h5>
                  <p className="small text-muted mb-0">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STATISTICS SECTION (Social Proof) */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-3">
              <h2 className="display-4 fw-bold">25M+</h2>
              <p className="text-secondary">Parcels Delivered</p>
            </div>
            <div className="col-md-3">
              <h2 className="display-4 fw-bold">120+</h2>
              <p className="text-secondary">Countries Reached</p>
            </div>
            <div className="col-md-3">
              <h2 className="display-4 fw-bold">500k</h2>
              <p className="text-secondary">Happy Clients</p>
            </div>
            <div className="col-md-3">
              <h2 className="display-4 fw-bold">15k</h2>
              <p className="text-secondary">Courier Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-5 bg-light">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <h2 className="display-5 fw-bold mb-4">How it <span className="text-danger">Works</span></h2>
              <p className="text-muted mb-4">Getting your package from A to B has never been easier. Follow our simple 3-step process.</p>
              
              <div className="d-flex mb-4">
                <div className="me-3"><span className="badge rounded-circle bg-danger p-3">01</span></div>
                <div>
                  <h5 className="fw-bold">Book Your Shipment</h5>
                  <p className="small text-muted">Use our app or web portal to schedule a pickup.</p>
                </div>
              </div>
              <div className="d-flex mb-4">
                <div className="me-3"><span className="badge rounded-circle bg-danger p-3">02</span></div>
                <div>
                  <h5 className="fw-bold">We Collect & Process</h5>
                  <p className="small text-muted">Our agent arrives at your door within 30 minutes.</p>
                </div>
              </div>
              <div className="d-flex">
                <div className="me-3"><span className="badge rounded-circle bg-danger p-3">03</span></div>
                <div>
                  <h5 className="fw-bold">Real-time Delivery</h5>
                  <p className="small text-muted">Track your package until it reaches the destination.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-7 text-end">
              <img src="https://img.freepik.com/free-vector/logistics-concept-illustration_114360-1498.jpg" alt="Steps" className="img-fluid" style={{ maxHeight: '450px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white pt-5 border-top">
        <div className="container pb-4">
          <div className="row g-5">
            <div className="col-lg-4">
              <h3 className="fw-bold text-danger mb-4">Excel Technology</h3>
              <p className="text-muted">Leading the world in logistics innovation. Making the world smaller, one package at a time.</p>
              <div className="d-flex gap-3 fs-5">
                <i className="fab fa-facebook-f text-danger"></i>
                <i className="fab fa-twitter text-danger"></i>
                <i className="fab fa-linkedin-in text-danger"></i>
              </div>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="fw-bold mb-4">Company</h6>
              <ul className="list-unstyled text-muted small lh-lg">
                <li>About Us</li>
                <li>Careers</li>
                <li>News</li>
                <li>Partners</li>
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="fw-bold mb-4">Support</h6>
              <ul className="list-unstyled text-muted small lh-lg">
                <li>Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div className="col-lg-4">
              <h6 className="fw-bold mb-4">Subscribe to Newsletter</h6>
              <div className="input-group">
                <input type="text" className="form-control" placeholder="Email Address" />
                <button className="btn btn-danger px-3">Join</button>
              </div>
            </div>
          </div>
          <hr className="my-5 opacity-10" />
          <div className="text-center text-muted small">
            &copy; 2025 Courier and Parcel Management System. All rights reserved.
          </div>
        </div>
      </footer>

      {/* INLINE STYLES */}
      <style>
        {`
          .feature-hover {
            transition: all 0.3s ease;
            background: #fff;
          }
          .feature-hover:hover {
            transform: translateY(-10px);
            border-color: #dc3545 !important;
            box-shadow: 0 1rem 3rem rgba(0,0,0,0.1);
          }
          .btn-danger {
            background-color: #e61e2b;
            border-color: #e61e2b;
          }
          .text-danger {
            color: #e61e2b !important;
          }
          .bg-danger-subtle {
            background-color: #fff1f2 !important;
          }
        `}
      </style>
    </div>
     
    </div>
  );
}
