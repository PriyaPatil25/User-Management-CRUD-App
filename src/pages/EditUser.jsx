import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../services/userService";
import "../styles/form.css";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  // Fetch existing user data when the component mounts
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

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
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
    <div className="form-container">
 <div className="form-wrapper">
      <h1>Edit User</h1>

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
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

        <div className="form-group">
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

        <div className="form-group">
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

        <button type="submit" className="primary-btn">
          Update User
        </button>
      </form>
    </div>
    </div>
  );
}

export default EditUser;