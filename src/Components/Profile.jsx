import React from "react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Guest", email: "" };

  return (
    <div className="container mt-5">
      <h2>User Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default Profile;
