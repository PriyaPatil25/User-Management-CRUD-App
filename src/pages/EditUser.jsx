import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../services/userService";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const response = await getUserById(id);
        if (!mounted) return;

        setFormData({
          name: response.data.name,
          email: response.data.email,
          company: response.data.company.name,
        });
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    if (id) {
      // call asynchronously to avoid synchronous setState inside effect body
      load();
    }

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const updatedUser = {
        name: formData.name,
        email: formData.email,
        company: {
          name: formData.company,
        },
      };

      await updateUser(id, updatedUser);

      alert("User updated successfully!");

      navigate("/");
    } catch (error) {
      console.error("Failed to update user:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit User</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Company</label>
          <br />
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Update User</button>
      </form>
    </div>
  );
}

export default EditUser;