
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";
import "./Login.css";
import API_BASE_URL from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/users`);

      if (!response.ok) {
        throw new Error("ユーザー情報を取得できませんでした");
      }

      const users = await response.json();

      const matchedUser = users.find(
        (user) =>
          user.email === email &&
          user.password === password
      );

      if (!matchedUser) {
        setError("メールアドレスまたはパスワードが違います");
        return;
      }

      login({
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-heading">
          <h2>ログイン</h2>
          <p>TechShareへようこそ</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="login-field">
            <label htmlFor="email">メールアドレス</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">パスワード</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
              required
            />
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" className="login-submit">
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
