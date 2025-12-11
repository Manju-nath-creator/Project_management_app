import React from "react";

function Dashboard() {
  return (
    <div>
      <h1>Welcome to your Dashboard</h1>
      <p>You are successfully logged in.</p>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
