import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminList from "./components/AdminList";
import AddAdmin from "./components/AddAdmin";
import EditAdmin from "./components/EditAdmin";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <Router>
      <div className="container">
        <h1 className="text-center mt-3 mb-4">🛍️ Admin Management Dashboard</h1>
        <Routes>
          <Route path="/" element={<AdminList />} />
          <Route path="/add-admin" element={<AddAdmin />} />
          <Route path="/edit-admin/:id" element={<EditAdmin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
