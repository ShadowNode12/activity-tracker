import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import useAuth from "../context/useAuth";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(location.state?.message ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  async function submitLogin(event) {
    event.preventDefault();
    setStatus("");
    setIsError(false);
    setIsSubmitting(true);

    try {
      await login(email.trim(), password);
      const destination = location.state?.from?.pathname || "/";
      navigate(destination, { replace: true });
    } catch (error) {
      setIsError(true);
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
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
        <button className="auth-submit-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
        {status && <p className={isError ? "auth-form-status error" : "auth-form-status"} role={isError ? "alert" : "status"}>{status}</p>}
      </form>
      <p className="auth-switch-link">New to DailyTrack? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}

export default LoginPage;
