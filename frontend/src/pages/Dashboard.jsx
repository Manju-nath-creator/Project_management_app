import "./../styles/Dashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [risk, setRisk] = useState(null);
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      const res = await axios.get("http://localhost:5000/api/projects", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProjects(res.data.projects);
    } catch (error) {
      console.error("Projects Error:", error);
    }
  };

  const fetchRisk = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/insights/risk");
      setRisk(res.data);
    } catch (error) {
      console.error("Risk Error:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchProjects();
    fetchRisk();
  }, []);

  return (
    <div className="dashboard-layout">
      
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <h2 className="sidebar-title">Project AI</h2>

        <button className="sidebar-link" onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate("/create-project")}
        >
          + Create Project
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-content">
        
        <h1 className="page-title">Dashboard Overview</h1>

        {/* AI RISK CARD */}
        {risk && (
          <div className="card ai-card">
            <h3>AI Risk Analysis</h3>
            <p>
              <strong>Level:</strong>{" "}
              <span
                style={{
                  color:
                    risk.risk_level === "High" ||
                    risk.risk_level === "Critical"
                      ? "red"
                      : "green",
                }}
              >
                {risk.risk_level}
              </span>
            </p>
            <p>
              <strong>Score:</strong> {risk.risk_score}
            </p>
          </div>
        )}

        {/* PROJECT LIST */}
        <h2 className="section-title">Your Projects</h2>

        {projects.length === 0 ? (
          <p>No projects found. Create one from the sidebar.</p>
        ) : (
          <div className="project-grid">
            {projects.map((p) => (
              <div key={p.id} className="card project-card">
                <h3>{p.name}</h3>
                <p>{p.description || "No description available"}</p>
                <p>
                  <strong>Status:</strong> {p.status}
                </p>
                <p className="date">
                  Created: {new Date(p.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
