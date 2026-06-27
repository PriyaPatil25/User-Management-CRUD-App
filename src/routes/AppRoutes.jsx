import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import UserDetails from "../pages/UserDetails";
import CreateUser from "../pages/CreateUser";
import EditUser from "../pages/EditUser";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-user" element={<CreateUser />} />
      <Route path="/users/:id" element={<UserDetails />} />
      <Route path="/edit-user/:id" element={<EditUser />} />
    </Routes>
  );
}

export default AppRoutes;