import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import AgentDashboard from './pages/AgentDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import AgentScan from './pages/AgentScan.jsx';
import Nav from './shared/Navbar.jsx';
import Home from './pages/Home.jsx';
// import { useTranslation } from 'react-i18next';

/* ---------------- Protected Route ---------------- */
const Protected = ({ roles, children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

/* ---------------- Layout ---------------- */
const Layout = ({ children }) => {
  const { user } = useAuth();
  return (
    <>
       <Nav />
      {children}
    </>
  );
};

/* ---------------- App ---------------- */
export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/customer" element={
            <Protected roles={['CUSTOMER']}>
              <CustomerDashboard />
            </Protected>
          } />

          <Route path="/agent" element={
            <Protected roles={['AGENT']}>
              <AgentDashboard />
            </Protected>
          } />

          <Route path="/admin" element={
            <Protected roles={['ADMIN']}>
              <AdminDashboard />
            </Protected>
          } />

          <Route path="/agent/scan" element={
            <Protected roles={['AGENT']}>
              <AgentScan />
            </Protected>
          } />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}

