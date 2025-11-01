import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllUsers } from "../services/api";
import "./Listing.css";

const Listing = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      setError(err.message || "Failed to fetch users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="listing-container">
        <div className="listing-content">
          <div className="loading">Loading users...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="listing-container">
      <div className="listing-content">
        <h1>All Users</h1>
        {error && <div className="error-message">{error}</div>}
        {users.length > 0 ? (
          <div className="users-list">
            {users.map((user, index) => (
              <Link
                key={index}
                to={`/user/${encodeURIComponent(
                  user.name || user.user_name || index
                )}`}
                className="user-item"
              >
                <div className="user-name">
                  {user.name || user.user_name || `User ${index + 1}`}
                </div>
                {user.company && (
                  <div className="user-company">{user.company}</div>
                )}
              </Link>
            ))}
          </div>
        ) : (
          !error && <div className="no-users">No users found</div>
        )}
      </div>
    </div>
  );
};

export default Listing;
