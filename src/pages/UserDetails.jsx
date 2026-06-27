import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUserById } from "../services/userService";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await getUserById(id);
      setUser(response.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (!user) {
    return <p style={{ padding: "20px" }}>Loading user...</p>;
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