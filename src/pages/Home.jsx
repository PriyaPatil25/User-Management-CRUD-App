import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers, deleteUser } from "../services/userService";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await getUsers();
    setUsers(response.data);
  } catch (error) {
    console.error("Failed to fetch users:", error);
    setError("Failed to load users. Please try again.");
  } finally {
    setLoading(false);
  }
};

    fetchUsers();
  }, []);
  const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmed) {
    return;
  }

  try {
    await deleteUser(id);

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );

    alert("User deleted successfully!");
  } catch (error) {
    console.error("Failed to delete user:", error);
    alert("Something went wrong.");
  }
};
if (loading) {
  return <p style={{ padding: "20px" }}>Loading users...</p>;
}

if (error) {
  return (
    <p style={{ padding: "20px", color: "red" }}>
      {error}
    </p>
  );
}

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Management</h1>

      <Link to="/create-user">
        <button style={{ margin: "20px 0" }}>Add User</button>
      </Link>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.company.name}</td>
              <td>
  <Link to={`/users/${user.id}`}>View</Link>
  {" | "}
  <Link to={`/edit-user/${user.id}`}>Edit</Link>
  {" | "}
  <button
    onClick={() => handleDelete(user.id)}
    style={{
      border: "none",
      background: "none",
      color: "red",
      cursor: "pointer",
    }}
  >
    Delete
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;