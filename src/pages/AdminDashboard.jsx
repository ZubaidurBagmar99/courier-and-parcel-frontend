import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [metrics, setMetrics] = useState({ dailyBookings: 0, failedDeliveries: 0, codTotalAmount: 0 });
  const [users, setUsers] = useState([]);
  const [parcels, setParcels] = useState([]);
  const [assignForm, setAssignForm] = useState({ parcelId: '', agentId: '' });
  
  // Pagination & Filters
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const load = async () => {
    try {
      const { data: a } = await api.get('/parcels/analytics');
      setMetrics(a);
      const { data: u } = await api.get(`/admin/users?page=${page}&limit=${limit}${roleFilter ? `&role=${roleFilter}` : ''}`);
      setUsers(u.users || []);
      const { data: p } = await api.get(`/admin/parcels?page=${page}&limit=${limit}${statusFilter ? `&status=${statusFilter}` : ''}`);
      setParcels(p.parcels || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { load(); }, [page, limit, roleFilter, statusFilter]);

  // Actions
  const activate = async (id) => { await api.patch(`/admin/users/${id}/activate`); load(); };
  const deactivate = async (id) => { await api.patch(`/admin/users/${id}/deactivate`); load(); };
  const changeRole = async (id, role) => { await api.patch(`/admin/users/${id}/role`, { role }); load(); };
  const deleteUser = async (id) => { if(window.confirm("Delete this user?")) { await api.delete(`/admin/users/${id}`); load(); }};

  const assign = async () => {
    if (!assignForm.parcelId || !assignForm.agentId) return;
    await api.post(`/parcels/${assignForm.parcelId}/assign`, { agentId: assignForm.agentId });
    load();
  };

  return (
    <div className="container-fluid p-0 overflow-hidden">
      <div className="row g-0 vh-100">
        
        {/* --- Sidebar --- */}
        <nav className="col-md-3 col-lg-2 bg-dark text-white p-3 shadow-lg">
          <div className="d-flex align-items-center mb-4 px-2">
            {/* <i className="fas fa-truck-loading text-danger fs-3 me-2"></i> */}
            <span className="fs-4 fw-bold tracking-tight">Admin Dashboard</span>
          </div>
          <ul className="nav nav-pills flex-column mb-auto">
            <li className="nav-item mb-2">
              <button className={`nav-link w-100 text-start border-0 ${activeTab === 'dashboard' ? 'active bg-danger' : 'text-white opacity-75'}`} onClick={() => setActiveTab('dashboard')}>
                <i className="fas fa-chart-line me-2"></i> Dashboard
              </button>
            </li>
            <li className="nav-item mb-2">
              <button className={`nav-link w-100 text-start border-0 ${activeTab === 'users' ? 'active bg-danger' : 'text-white opacity-75'}`} onClick={() => setActiveTab('users')}>
                <i className="fas fa-users me-2"></i> Users List
              </button>
            </li>
            <li className="nav-item mb-2">
              <button className={`nav-link w-100 text-start border-0 ${activeTab === 'parcels' ? 'active bg-danger' : 'text-white opacity-75'}`} onClick={() => setActiveTab('parcels')}>
                <i className="fas fa-box me-2"></i> Parcel Records
              </button>
            </li>
          </ul>
        </nav>

        {/* --- Main Content Area --- */}
        <main className="col-md-9 col-lg-10 bg-light overflow-auto p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
            <h2 className="fw-bold text-capitalize text-secondary">{activeTab} View</h2>
            <div className="d-flex gap-2">
               <a href={`${import.meta.env.VITE_API_BASE_URL}/parcels/export/csv`} className="btn btn-outline-success btn-sm"><i className="fas fa-file-csv"></i> CSV</a>
               <a href={`${import.meta.env.VITE_API_BASE_URL}/parcels/export/pdf`} className="btn btn-outline-danger btn-sm"><i className="fas fa-file-pdf"></i> PDF</a>
            </div>
          </div>

          {/* ---------------- Metrics (Dashboard Tab) ---------------- */}
          {activeTab === 'dashboard' && (
            <div className="row g-4 mb-5">
              <div className="col-md-4">
                <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-white">
                  <div className="fs-1 text-primary mb-2"><i className="fas fa-calendar-check"></i></div>
                  <h6 className="text-muted text-uppercase small">Daily Bookings</h6>
                  <h2 className="fw-bold mb-0">{metrics.dailyBookings}</h2>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-white">
                  <div className="fs-1 text-danger mb-2"><i className="fas fa-exclamation-circle"></i></div>
                  <h6 className="text-muted text-uppercase small">Failed Deliveries</h6>
                  <h2 className="fw-bold mb-0">{metrics.failedDeliveries}</h2>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-white">
                  <div className="fs-1 text-success mb-2"><i className="fas fa-wallet"></i></div>
                  <h6 className="text-muted text-uppercase small">Total COD Collection</h6>
                  <h2 className="fw-bold mb-0">৳{metrics.codTotalAmount}</h2>
                </div>
              </div>

              {/* Assign Agent Section */}
              <div className="col-12 mt-4">
                <div className="card border-0 shadow-sm p-4 rounded-4">
                  <h5 className="fw-bold mb-3">Assign Delivery Agent</h5>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <select className="form-select border-0 bg-light" value={assignForm.parcelId} onChange={e=>setAssignForm({...assignForm, parcelId:e.target.value})}>
                        <option value="">Select Parcel</option>
                        {parcels.map(p => <option key={p._id} value={p._id}>ID: {p._id.slice(-6)} ({p.status})</option>)}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <select className="form-select border-0 bg-light" value={assignForm.agentId} onChange={e=>setAssignForm({...assignForm, agentId:e.target.value})}>
                        <option value="">Select Agent</option>
                        {users.filter(u=>u.role==='AGENT').map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <button className="btn btn-primary w-100 fw-bold" onClick={assign}>Assign Agent</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ---------------- Users Management Tab ---------------- */}
          {activeTab === 'users' && (
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="bg-white p-3 border-bottom d-flex justify-content-between align-items-center">
                <span className="fw-bold">All Registered Users</span>
                <select className="form-select w-auto py-0" onChange={e=>setRoleFilter(e.target.value)}>
                  <option value="">All Roles</option>
                  <option value="ADMIN">Admin</option>
                  <option value="AGENT">Agent</option>
                  <option value="CUSTOMER">Customer</option>
                </select>
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="px-4 py-3 border-0">Name</th>
                      <th className="py-3 border-0">Email</th>
                      <th className="py-3 border-0">Role</th>
                      <th className="py-3 border-0">Status</th>
                      <th className="py-3 border-0 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td className="px-4 fw-medium">{u.name}</td>
                        <td className="text-muted">{u.email}</td>
                        <td>
                          <select className="form-select form-select-sm w-auto" value={u.role} onChange={e=>changeRole(u.id, e.target.value)}>
                            <option value="ADMIN">Admin</option>
                            <option value="AGENT">Agent</option>
                            <option value="CUSTOMER">Customer</option>
                          </select>
                        </td>
                        <td>
                          <span className={`badge rounded-pill ${u.isActive ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                            {u.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="text-center">
                          <button className={`btn btn-sm me-1 ${u.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`} onClick={() => u.isActive ? deactivate(u.id) : activate(u.id)}>
                            <i className={`fas ${u.isActive ? 'fa-user-slash' : 'fa-user-check'}`}></i>
                          </button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteUser(u.id)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ---------------- Parcels Management Tab ---------------- */}
          {activeTab === 'parcels' && (
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
               <div className="bg-white p-3 border-bottom d-flex justify-content-between">
                <span className="fw-bold">Parcel History</span>
                <select className="form-select w-auto py-0" onChange={e=>setStatusFilter(e.target.value)}>
                    <option value="">Filter Status</option>
                    <option value="NEW">New</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="FAILED">Failed</option>
                </select>
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="px-4">Parcel ID</th>
                      <th>Customer</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th className="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parcels.map(p => (
                      <tr key={p._id}>
                        <td className="px-4 font-monospace small text-primary">#{p._id.slice(-6)}</td>
                        <td>{p.customerName || 'N/A'}</td>
                        <td className="fw-bold text-dark">৳{p.price}</td>
                        <td>
                          <span className={`badge ${p.status === 'DELIVERED' ? 'bg-success' : p.status === 'FAILED' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="text-center">
                          <button className="btn btn-light btn-sm text-primary me-2"><i className="fas fa-edit"></i></button>
                          <button className="btn btn-light btn-sm text-danger"><i className="fas fa-trash-alt"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pagination Controls */}
          <div className="mt-4 d-flex justify-content-between align-items-center bg-white p-3 rounded-4 shadow-sm">
            <div className="small text-muted">Page <b>{page}</b> Showing {limit} records</div>
            <div className="btn-group">
              <button className="btn btn-outline-secondary btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button>
              <button className="btn btn-outline-secondary btn-sm" onClick={() => setPage(p => p + 1)}>Next</button>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .nav-link { border-radius: 8px; font-size: 0.95rem; }
        .nav-link:hover { background-color: rgba(255,255,255,0.1); }
        .card { transition: transform 0.2s; }
        .card:hover { transform: translateY(-5px); }
        .bg-success-subtle { background-color: #d1e7dd; color: #0f5132; }
        .bg-danger-subtle { background-color: #f8d7da; color: #842029; }
        thead th { font-size: 0.8rem; letter-spacing: 0.5px; }
      `}</style>
    </div>
  );
}