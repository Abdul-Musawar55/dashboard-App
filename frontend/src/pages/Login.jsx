import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input placeholder="Email" style={styles.input} onChange={e => setData({...data,email:e.target.value})}/>
          <input type="password" placeholder="Password" style={styles.input} onChange={e => setData({...data,password:e.target.value})}/>
          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
}

// same styles as Register
const styles = { container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f2f5" },
  card: { padding: "30px", borderRadius: "10px", background: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", width: "350px" },
  title: { textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc", fontSize: "16px" },
  button: { padding: "10px", borderRadius: "5px", border: "none", background: "#4f46e5", color: "white", fontSize: "16px", cursor: "pointer" },};
