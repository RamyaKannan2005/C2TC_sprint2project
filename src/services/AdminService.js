import axios from "axios";

const BASE_URL = "http://localhost:8081/admin";

class AdminService {
  getAllAdmins() {
    return axios.get(BASE_URL,);
  }

  getAdminById(id) {
    return axios.get(`${BASE_URL}/${id}`);
  }

  createAdmin(admin) {
    return axios.post(BASE_URL, admin);
  }

  updateAdmin(id, admin) {
    return axios.put(`${BASE_URL}/${id}`, admin);
  }

  deleteAdmin(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }
}

export default new AdminService();