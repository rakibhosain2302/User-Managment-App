import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../Context/UserContext";

const UserForm = () => {
  const { addUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
  });

  // 🔍 Field-wise validation
  useEffect(() => {
    const newErrors = {};

    if (formData.name && formData.name.length < 5) {
      newErrors.name = "Name must be at least 5 characters";
    }

    if (formData.email && !formData.email.includes("@")) {
      newErrors.email = "Invalid email address";
    }
    setErrors(newErrors);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid =
    !errors.name && !errors.email && formData.name && formData.email;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    addUser(formData);

    setFormData({ name: "", email: "" });
    setErrors({ name: "", email: "" });
  };

  return (
    <div className="mt-5 d-flex justify-content-center card p-3">
      <h3 className="text-center mb-3">User Form</h3>

      <form onSubmit={handleSubmit}>
        {/* 👤 Name */}
        <input
          type="text"
          name="name"
          className="form-control w-100 mb-1"
          placeholder="Enter User Name"
          value={formData.name}
          onChange={handleChange}
          style={{
            borderColor: errors.name ? "red" : "green",
            boxShadow: errors.name ? "0 0 5px red" : "0 0 5px green",
          }}
        />
        {errors.name && <small className="text-danger">{errors.name}</small>}

        {/* 📧 Email */}
        <input
          type="email"
          name="email"
          className="form-control w-100 mt-3 mb-1"
          placeholder="Enter Email Address"
          value={formData.email}
          onChange={handleChange}
          style={{
            borderColor: errors.email ? "red" : "green",
            boxShadow: errors.email ? "0 0 5px red" : "0 0 5px green",
          }}
        />
        {errors.email && <small className="text-danger">{errors.email}</small>}

        <div className="text-center">
          <button
            type="submit"
            className="btn btn-success btn-sm mt-3"
            disabled={!isFormValid}
          >
            Add User
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
