import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");

  function submitLogin(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setStatus("Enter an email address and password to continue.");
      return;
    }
    setStatus("Your form looks valid. Sign-in will be connected later.");
  }

  return (
    <AuthLayout
      description="Sign in to pick up where you left off."
      eyebrow="WELCOME BACK"
      title="Sign in"
    >
      <form className="auth-form" onSubmit={submitLogin}>
        <label className="auth-field">
          <span>Email address</span>
          <input
            autoComplete="email"
            maxLength={255}
            onChange={(event) => { setEmail(event.target.value); setStatus(""); }}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
        </label>
        <label className="auth-field">
          <span>Password</span>
          <span className="password-input-wrap">
            <input
              autoComplete="current-password"
              maxLength={72}
              onChange={(event) => { setPassword(event.target.value); setStatus(""); }}
              placeholder="Enter your password"
              required
              type={showPassword ? "text" : "password"}
              value={password}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="password-visibility-button"
              onClick={() => setShowPassword((visible) => !visible)}
              type="button"
            >{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </span>
        </label>
        <button className="auth-submit-button" type="submit">Sign in</button>
        {status && <p className="auth-form-status" role="status">{status}</p>}
      </form>
      <p className="auth-switch-link">New to DailyTrack? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}

export default LoginPage;
