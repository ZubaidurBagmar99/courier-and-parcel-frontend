import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form
      onSubmit={submit}
      style={{ maxWidth: 600, margin: "24px auto" }}
      className="row needs-validation"
      noValidate
    >
      <h3>Register</h3>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div className="col-md-8">
        <label htmlFor="validationCustom01" className="form-label">
          Name
        </label>
        <input
          type="text"
          className="form-control"
          id="validationCustom01"
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <div className="valid-feedback">Looks good!</div>
      </div>

      <div className="col-md-8">
        <label htmlFor="validationCustom02" className="form-label">
          Email
        </label>
        <input
          type="email"
          className="form-control"
          id="validationCustom02"
          required
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <div className="valid-feedback">Looks good!</div>
      </div>
      <div className="col-md-8">
        <label htmlFor="validationCustom03" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          id="validationCustom03"
          required
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <div className="valid-feedback">Looks good!</div>
      </div>

      {/* <div className="col-md-8 mt-3">

        <label htmlFor="validationCustom04" className="form-label">
          Role
        </label>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="CUSTOMER">Customer</option>
          <option value="AGENT">Delivery Agent</option>
          <option value="ADMIN">Admin</option>
        </select>
        <div className="valid-feedback">Looks good!</div>
      </div> */}
      <div className="col-md-8 mt-3">


        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </div>

    </form>
  );
}
