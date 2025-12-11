import React, { useState } from "react";
import axios from "axios";

const CreateProject = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreateProject = async (e) => {
    e.preventDefault();

    const payload = { name, description };
    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/projects",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Project created successfully!");
      setName("");
      setDescription("");

    } catch (error) {
      console.error(error);
      alert("Failed to create project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create New Project</h2>

      <form onSubmit={handleCreateProject}>
        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>

        <button type="submit">Create Project</button>
      </form>
    </div>
  );
};

export default CreateProject;
