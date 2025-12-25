import React, { useEffect, useState } from "react";
import api from "../api";
import MapboxMap from "../components/MapboxMap";
import { geocodeAddress } from "../utils/geocode";

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState("booking"); // booking or history
  const [form, setForm] = useState({
    pickupAddress: "",
    deliveryAddress: "",
    sizeType: "SMALL",
    paymentType: "COD",
    codAmount: 0,
    pickupLocation: null,
    deliveryLocation: null,
  });

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadParcels = async () => {
    try {
      const { data } = await api.get("/parcels/mine");
      setParcels(data.parcels || []);
    } catch (err) { console.error("Load error", err); }
  };

  useEffect(() => { loadParcels(); }, []);

  const handleDeliveryChange = async (e) => {
    const address = e.target.value;
    setForm((p) => ({ ...p, deliveryAddress: address }));
    const loc = await geocodeAddress(address);
    if (loc) setForm((p) => ({ ...p, deliveryLocation: loc }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      pickupLocation: form.pickupLocation || { lat: 23.8103, lng: 90.4125 },
      deliveryLocation: form.deliveryLocation || { lat: 23.8103, lng: 90.4125 },
    };

    try {
      await api.post("/parcels", payload);
      setForm({
        pickupAddress: "", deliveryAddress: "", sizeType: "SMALL",
        paymentType: "COD", codAmount: 0, pickupLocation: null, deliveryLocation: null,
      });
      await loadParcels();
      setActiveTab("history"); // Order create hole history-te niye jabe
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      DELIVERED: "bg-success-subtle text-success border-success",
      FAILED: "bg-danger-subtle text-danger border-danger",
      NEW: "bg-primary-subtle text-primary border-primary",
      IN_TRANSIT: "bg-warning-subtle text-warning-emphasis border-warning",
    };
    return map[status] || "bg-secondary-subtle text-secondary";
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold text-dark">Welcome Back! 👋</h2>
              <p className="text-muted">Manage your parcels and track deliveries in real-time.</p>
            </div>
            <div className="btn-group p-1 bg-light rounded-pill shadow-sm">
              <button 
                className={`btn rounded-pill px-4 ${activeTab === 'booking' ? 'btn-danger shadow' : 'btn-light border-0'}`}
                onClick={() => setActiveTab('booking')}
              >
                New Order
              </button>
              <button 
                className={`btn rounded-pill px-4 ${activeTab === 'history' ? 'btn-danger shadow' : 'btn-light border-0'}`}
                onClick={() => setActiveTab('history')}
              >
                History
              </button>
            </div>
          </div>

          {activeTab === "booking" ? (
            <div className="row g-4 animate-in">
              {/* Form Side */}
              <div className="col-md-7">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                  <div className="card-header bg-white py-3 border-0">
                    <h5 className="mb-0 fw-bold"><i className="fas fa-plus-circle text-danger me-2"></i>Order Details</h5>
                  </div>
                  <div className="card-body p-4 pt-0">
                    <form onSubmit={submit} className="row g-3">
                      <div className="col-12">
                        <label className="form-label small fw-bold text-uppercase">Pickup Address</label>
                        <div className="input-group">
                          <span className="input-group-text bg-light border-0 text-muted"><i className="fas fa-map-marker-alt"></i></span>
                          <input className="form-control border-0 bg-light" value={form.pickupAddress} onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })} placeholder="Apartment, Street Name..." required />
                        </div>
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-bold text-uppercase">Delivery Address</label>
                        <div className="input-group">
                          <span className="input-group-text bg-light border-0 text-muted"><i className="fas fa-paper-plane"></i></span>
                          <input className="form-control border-0 bg-light" value={form.deliveryAddress} onChange={handleDeliveryChange} placeholder="Destination Address..." required />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-bold text-uppercase">Package Size</label>
                        <select className="form-select border-0 bg-light" value={form.sizeType} onChange={(e) => setForm({ ...form, sizeType: e.target.value })}>
                          <option value="SMALL">Small (Document)</option>
                          <option value="MEDIUM">Medium (Box)</option>
                          <option value="LARGE">Large (Furniture)</option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-bold text-uppercase">Payment Method</label>
                        <select className="form-select border-0 bg-light" value={form.paymentType} onChange={(e) => setForm({ ...form, paymentType: e.target.value })}>
                          <option value="COD">Cash on Delivery</option>
                          <option value="PREPAID">Prepaid</option>
                        </select>
                      </div>

                      {form.paymentType === "COD" && (
                        <div className="col-12">
                          <label className="form-label small fw-bold text-uppercase">COD Amount (৳)</label>
                          <input type="number" className="form-control border-0 bg-light" value={form.codAmount} onChange={(e) => setForm({ ...form, codAmount: Number(e.target.value) })} placeholder="0.00" />
                        </div>
                      )}

                      <div className="col-12 pt-3">
                        <button className="btn btn-danger w-100 py-3 rounded-3 fw-bold shadow-sm" disabled={loading}>
                          {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="fas fa-check-circle me-2"></i>}
                          Confirm & Book Order
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              {/* Map/Summary Side */}
              <div className="col-md-5">
                <div className="card border-0 shadow-sm rounded-4 h-100 p-3 bg-white">
                  <h6 className="fw-bold mb-3">Live Preview</h6>
                  <div className="rounded-3 overflow-hidden border" style={{ height: '300px' }}>
                    <MapboxMap location={form.deliveryLocation || { lat: 23.8103, lng: 90.4125 }} height={300} />
                  </div>
                  <div className="mt-4 p-3 bg-danger-subtle rounded-3">
                    <p className="small mb-1 text-danger fw-bold"><i className="fas fa-info-circle me-2"></i>Estimated Delivery</p>
                    <p className="mb-0 small text-dark opacity-75">Your package will be delivered within 24-48 hours after pickup.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* --- ORDER HISTORY SECTION --- */
            <div className="card border-0 shadow-sm rounded-4 animate-in">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                      <tr className="text-muted small fw-bold text-uppercase">
                        <th className="px-4 py-3 border-0">Order ID</th>
                        <th className="py-3 border-0">Date & Time</th>
                        <th className="py-3 border-0">Destination</th>
                        <th className="py-3 border-0">Status</th>
                        <th className="py-3 border-0 text-end px-4">COD</th>
                      </tr>
                    </thead>
                    <tbody className="border-0">
                      {parcels.length === 0 ? (
                        <tr><td colSpan="5" className="text-center py-5 text-muted">No orders found. Create your first shipment!</td></tr>
                      ) : (
                        parcels.map((p) => (
                          <tr key={p._id} className="border-bottom-0">
                            <td className="px-4 fw-bold text-primary small">#{p._id.slice(-6).toUpperCase()}</td>
                            <td>
                              <div className="small fw-medium">{new Date(p.createdAt).toLocaleDateString()}</div>
                              <div className="x-small text-muted">{new Date(p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                            </td>
                            <td>
                              <div className="small text-truncate" style={{maxWidth: '200px'}} title={p.deliveryAddress}>
                                {p.deliveryAddress}
                              </div>
                            </td>
                            <td>
                              <span className={`badge border px-3 py-2 rounded-pill ${getStatusBadge(p.status)}`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="text-end px-4 fw-bold text-dark">৳{p.codAmount || 0}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .animate-in {
          animation: fadeIn 0.4s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .x-small { font-size: 0.75rem; }
        .bg-success-subtle { background-color: #d1e7dd !important; }
        .bg-danger-subtle { background-color: #f8d7da !important; }
        .bg-primary-subtle { background-color: #cfe2ff !important; }
        .bg-warning-subtle { background-color: #fff3cd !important; }
      `}</style>
    </div>
  );
}