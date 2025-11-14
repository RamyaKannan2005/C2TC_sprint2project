import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";

function AddAdmin() {
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const saveAdmin = (e) => {
    e.preventDefault();
    AdminService.createAdmin(admin).then(() => navigate("/"));
  };

  return (
    <div className="container mt-4">
      <h2>Add New Admin</h2>
      <form onSubmit={saveAdmin}>
        {["name", "email", "password", "phone", "role", "address"].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label text-capitalize">{field}</label>
            <input
              type="text"
              name={field}
              className="form-control"
              value={admin[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button className="btn btn-success">Save</button>
      </form>
    </div>
  );
}

export default AddAdmin;
