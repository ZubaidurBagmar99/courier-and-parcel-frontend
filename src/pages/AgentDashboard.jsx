import React, { useEffect, useState } from "react";
import api from "../api";
import { io as socketClient } from "socket.io-client";
import "../assets/agent.css";

const socket = socketClient(
  import.meta.env.VITE_API_BASE_URL?.replace("/api", "") || "http://localhost:5000"
);

export default function AgentDashboard() {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("ALL");

  // ---------------- Load parcels ----------------
  const load = async () => {
    const { data } = await api.get("/agent/assigned");
    setParcels(data.parcels || []);
  };

  // ---------------- Update status ----------------
  const updateStatus = async (id, status) => {
    setLoading(true);
    try {
      await api.post(`/parcels/${id}/status`, { status });
      load();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    socket.on("parcel:assigned", load);
    socket.on("parcel:statusUpdated", load);
    return () => {
      socket.off("parcel:assigned", load);
      socket.off("parcel:statusUpdated", load);
    };
  }, []);

  // ---------------- Filter ----------------
  const filteredParcels =
    filterStatus === "ALL"
      ? parcels
      : parcels.filter(p => p.status === filterStatus);

  // ---------------- Counters ----------------
  const count = status => parcels.filter(p => p.status === status).length;

  return (
    <div className="admin-wrapper">
      {/* ================= Sidebar ================= */}
      <aside className="sidebar">
        <h3 className="brand">🚚 Courier</h3>
        <ul>
          <li className={filterStatus==="ALL" ? "active" : ""} onClick={()=>setFilterStatus("ALL")}>
            📦 All Parcels
          </li>
          <li className={filterStatus==="NEW" ? "active" : ""} onClick={()=>setFilterStatus("NEW")}>
            🆕 New Delivery
          </li>
          <li className={filterStatus==="PICKED_UP" ? "active" : ""} onClick={()=>setFilterStatus("PICKED_UP")}>
            📤 Picked Up
          </li>
          <li className={filterStatus==="IN_TRANSIT" ? "active" : ""} onClick={()=>setFilterStatus("IN_TRANSIT")}>
            🚴 In Transit
          </li>
          <li className={filterStatus==="DELIVERED" ? "active" : ""} onClick={()=>setFilterStatus("DELIVERED")}>
            ✅ Delivered
          </li>
          <li className={filterStatus==="FAILED" ? "active" : ""} onClick={()=>setFilterStatus("FAILED")}>
            ❌ Failed
          </li>
        </ul>
      </aside>

      {/* ================= Main ================= */}
      <div className="main">
        <div className="topbar">
          <h2>Agent Dashboard</h2>
        </div>

        {/* ================= Cards ================= */}
        <div className="cards">
          <div className="card blue">
            <h2>{parcels.length}</h2>
            <p>Total</p>
          </div>
          <div className="card yellow">
            <h2>{count("IN_TRANSIT")}</h2>
            <p>In Transit</p>
          </div>
          <div className="card green">
            <h2>{count("DELIVERED")}</h2>
            <p>Delivered</p>
          </div>
          <div className="card red">
            <h2>{count("FAILED")}</h2>
            <p>Failed</p>
          </div>
        </div>

        {/* ================= Parcel Table ================= */}
        <div className="panel">
          <h3>Assigned Parcels</h3>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Parcel</th>
                  <th>Customer</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredParcels.map((p, i) => (
                  <tr key={p._id}>
                    <td>{i + 1}</td>
                    <td>
                      <b>{p._id.slice(-6)}</b><br />
                      <small>{p.sizeType}</small>
                    </td>
                    <td>
                      {p.customer?.name || "N/A"}<br />
                      <small>{p.customer?.phone || ""}</small>
                    </td>
                    <td>
                      {p.paymentType}
                      {p.paymentType === "COD" && ` (৳${p.codAmount})`}
                    </td>
                    <td>
                      <span className={`badge ${p.status.toLowerCase()}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        disabled={loading || p.status === "DELIVERED"}
                        onClick={() => updateStatus(p._id, "PICKED_UP")}
                      >
                        Picked
                      </button>
                      <button
                        disabled={loading || p.status === "DELIVERED"}
                        onClick={() => updateStatus(p._id, "IN_TRANSIT")}
                      >
                        Transit
                      </button>
                      <button
                        disabled={loading || p.status === "DELIVERED"}
                        onClick={() => updateStatus(p._id, "DELIVERED")}
                      >
                        Deliver
                      </button>
                      <button
                        disabled={loading || p.status === "DELIVERED"}
                        onClick={() => updateStatus(p._id, "FAILED")}
                      >
                        Fail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredParcels.length === 0 && (
              <p className="empty">No parcels found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
