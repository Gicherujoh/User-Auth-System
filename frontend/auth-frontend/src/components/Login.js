import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
//Baki06mwa
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      setToken(res.data.token);
      navigate("/profile");

    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data.message);
      } else {
        alert("Login failed. Backend server may not be running.");
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
          <p style={{ textAlign: "center", marginTop: "15px" }}>
        Already have an account?{" "}
        <Link to="/register" style={{ color: "#4f46e5", fontWeight: "bold" }}>
          Register
        </Link>
      </p>
      </form>
    </div>
  );
}

export default Login;