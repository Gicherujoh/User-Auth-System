import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: token }
        });
        setProfile(res.data);
      } catch (err) {
        alert("Unauthorized");
      }
    };

    fetchProfile();
  }, [token]);

  if (!profile) return <div style={{ textAlign: "center", marginTop: "40px" }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>My Profile</h2>

        <div style={styles.infoRow}>
          <span style={styles.label}>User ID</span>
          <span style={styles.value}>{profile.user.id}</span>
        </div>

        <div style={styles.infoRow}>
          <span style={styles.label}>Issued At</span>
          <span style={styles.value}>
            {new Date(profile.user.iat * 1000).toLocaleString()}
          </span>
        </div>

        <div style={styles.infoRow}>
          <span style={styles.label}>Token Expires</span>
          <span style={styles.value}>
            {new Date(profile.user.exp * 1000).toLocaleString()}
          </span>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    background: "#f3f4f6"
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "10px",
    width: "420px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#111827"
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #e5e7eb"
  },
  label: {
    fontWeight: "600",
    color: "#374151"
  },
  value: {
    color: "#6b7280",
    fontSize: "14px"
  }
};

export default Profile;