import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminService from "../services/AdminService";

function AdminList() {
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = () => {
    AdminService.getAllAdmins().then((res) => setAdmins(res.data));
  };

  const deleteAdmin = (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      AdminService.deleteAdmin(id).then(() => fetchAdmins());
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Admin List</h2>
      <Link to="/add-admin" className="btn btn-primary mb-3">
        ➕ Add Admin
      </Link>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin.id}>
              <td>{admin.id}</td>
              <td>{admin.name}</td>
              <td>{admin.email}</td>
              <td>{admin.phone}</td>
              <td>{admin.role}</td>
              <td>{admin.address}</td>
              <td>
                <Link to={`/edit-admin/${admin.id}`} className="btn btn-warning btn-sm me-2">
                  ✏️ Edit
                </Link>
                <button onClick={() => deleteAdmin(admin.id)} className="btn btn-danger btn-sm">
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminList;
