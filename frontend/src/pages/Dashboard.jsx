import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("/api/users", { headers: { Authorization: localStorage.getItem("token") } })
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Header with title and logout button */}
      <div style={styles.header}>
        <h2 style={styles.title}>Dashboard - Users</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Username</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Created At</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u._id} style={styles.row}>
              <td style={styles.td}>{u.username}</td>
              <td style={styles.td}>{u.email}</td>
              <td style={styles.td}>{new Date(u.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between", // left title, right logout button
    alignItems: "center",
    marginBottom: "25px",
  },

  title: {
    color: "#4f46e5",
    fontSize: "26px",
  },

  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },

  table: {
    width: "90%",
    margin: "auto",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
    borderRadius: "10px",
    overflow: "hidden",
  },

  th: {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "12px",
    fontSize: "16px",
    textAlign: "left",
  },

  td: {
    padding: "14px 12px",
    fontSize: "15px",
    borderBottom: "1px solid #eee",
  },

  row: {
    transition: "background 0.25s ease",
    cursor: "pointer",
  },
};
