import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleUser, updateUser } from "../services/api";
import "./User.css";

const User = () => {
  const { userName } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    company: "",
  });

  useEffect(() => {
    if (userName) {
      fetchUserData();
    } else {
      setError("User name is missing");
      setLoading(false);
    }
  }, [userName]);

  const fetchUserData = async () => {
    if (!userName) return;

    try {
      setLoading(true);
      setError("");
      const user = await getSingleUser(userName);

      if (user) {
        setFormData({
          name: user.name || user.user_name || "",
          age: user.age || "",
          gender: user.gender || "",
          company: user.company || user.company_name || "",
        });
      } else {
        setError("User not found");
      }
    } catch (err) {
      setError(err.message || "Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await updateUser(userName, formData);
      setSuccess("User updated successfully!");

      setTimeout(() => {
        navigate("/listing");
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to update user");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="user-container">
        <div className="user-content">
          <div className="loading">Loading user data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="user-container">
      <div className="user-content">
        <h1>User Details</h1>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">User Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter user name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">User Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">User Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="company">User Company Name</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Enter company name"
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/listing")}
              className="cancel-button"
            >
              Cancel
            </button>
            <button type="submit" className="save-button" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default User;
