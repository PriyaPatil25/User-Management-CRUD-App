import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUserById } from "../services/userService";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const fetchUser = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await getUserById(id);
    setUser(response.data);
  } catch (error) {
    console.error("Failed to fetch user:", error);
    setError("Failed to load user details.");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchUser();
  }, [id]);

 if (loading) {
  return <p style={{ padding: "20px" }}>Loading user...</p>;
}

if (error) {
  return (
    <p style={{ padding: "20px", color: "red" }}>
      {error}
    </p>
  );
}

if (!user) {
  return null;
}

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      >
        <p>
          <strong>ID:</strong> {user.id}
        </p>

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Username:</strong> {user.username}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Phone:</strong> {user.phone}
        </p>

        <p>
          <strong>Website:</strong> {user.website}
        </p>

        <p>
          <strong>Company:</strong> {user.company.name}
        </p>

        <p>
          <strong>City:</strong> {user.address.city}
        </p>
      </div>

      <Link to="/">
        <button style={{ marginTop: "20px" }}>
          Back to Users
        </button>
      </Link>
    </div>
  );
}

export default UserDetails;