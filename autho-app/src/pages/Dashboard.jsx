import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false); 
    navigate("/login", { replace: true });
  };

  return (
    <div className="container">
      <h2>Welcome, {username}! 🎉</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
