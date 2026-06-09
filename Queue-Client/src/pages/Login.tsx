import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/authService";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login: saveToken } = useContext(AuthContext);

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await login({
        userName,
        password,
      });

      saveToken(res.data.token);

      navigate("/dashboard");
    } catch {
      alert("שם משתמש או סיסמה שגויים");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Tipat Halav</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="User Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

        <Link to="/register">
          Create Account
        </Link>
      </div>
    </div>
  );
}