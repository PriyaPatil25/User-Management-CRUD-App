import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../services/userService";
import "../styles/form.css";

function CreateUser() {
  const navigate = useNavigate();

  // Initialize form data state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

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
      const userData = {
        name: formData.name,
        email: formData.email,
        company: {
          name: formData.company,
        },
      };

      await createUser(userData);

      alert("User created successfully!");

      navigate("/");
    } catch (error) {
      console.error("Failed to create user:", error);
      alert("Something went wrong.");
    }
  };

  return (
<div className="form-container">
  <div className="form-wrapper">
      <h1>Add User</h1>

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
          Create User
        </button>
      </form>
    </div>
    </div>
  );
}

export default CreateUser;