
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `http://localhost:5000/api/admin/users/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(response.data.user || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "User not found.");
      }
    };

    fetchUser();
  }, [id]);

  if (error) return <p className="error-message">{error}</p>;
  if (!user) return <p>Loading user details...</p>;

  return (
    <div className="details-card">
      <h1>User Details</h1>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Mobile:</strong> {user.mobile || "-"}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Status:</strong> {user.status}</p>

      <Link to="/admin/users">Back to Users</Link>
    </div>
  );
}

export default UserDetails;
