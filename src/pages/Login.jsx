import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 600, margin: '24px auto' }} className="row g-3 needs-validation" noValidate>
      <h3>Login</h3>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div className="col-md-8">
        <label htmlFor="validationCustom01" className="form-label">
          Email
        </label>
        <input
          className="form-control" 
          id="validationCustom01"
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e=>setForm({...form, email:e.target.value})}
        />
        <div className="valid-feedback">Looks good!</div>
      </div>
      <div className="col-md-8">
        <label htmlFor="validationCustom02" className="form-label">
          Password
        </label>
        <input
          className="form-control" 
          id="validationCustom02"
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e=>setForm({...form, password:e.target.value})}
        />
        <div className="valid-feedback">Looks good!</div>
      </div>
      <div className="col-md-8 mt-3">
        <button type="submit" className="btn btn-primary">Login</button>
      </div>
    </form>
  );
}