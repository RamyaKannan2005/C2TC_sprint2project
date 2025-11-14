import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminService from "../services/AdminService";

function EditAdmin() {
  const [admin, setAdmin] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    AdminService.getAdminById(id).then((res) => setAdmin(res.data));
  }, [id]);

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const updateAdmin = (e) => {
    e.preventDefault();
    AdminService.updateAdmin(id, admin).then(() => navigate("/"));
  };

  return (
    <div className="container mt-4">
      <h2>Edit Admin</h2>
      <form onSubmit={updateAdmin}>
        {["name", "email", "password", "phone", "role", "address"].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label text-capitalize">{field}</label>
            <input
              type="text"
              name={field}
              className="form-control"
              value={admin[field] || ""}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
}

export default EditAdmin;
