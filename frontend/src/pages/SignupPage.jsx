import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import useAuth from "../context/useAuth";

function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  async function submitSignup(event) {
    event.preventDefault();
    setStatus("");
    setIsError(false);

    if (password !== confirmPassword) {
      setIsError(true);
      setStatus("The passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await signup(name.trim(), email.trim(), password);
      navigate("/login", {
        replace: true,
        state: { message: "Account created. Sign in with your new account." },
      });
    } catch (error) {
      setIsError(true);
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      description="Create a space for your daily plans and progress."
      eyebrow="GET STARTED"
      title="Create your account"
    >
      <form className="auth-form" onSubmit={submitSignup}>
        <label className="auth-field">
          <span>Your name</span>
          <input
            autoComplete="name"
            maxLength={255}
            onChange={(event) => { setName(event.target.value); setStatus(""); }}
            placeholder="Name"
            required
            type="text"
            value={name}
          />
        </label>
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
          <span>Password <small>8–72 characters</small></span>
          <span className="password-input-wrap">
            <input
              autoComplete="new-password"
              maxLength={72}
              minLength={8}
              onChange={(event) => { setPassword(event.target.value); setStatus(""); }}
              placeholder="Create a password"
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
        <label className="auth-field">
          <span>Confirm password</span>
          <input
            autoComplete="new-password"
            maxLength={72}
            minLength={8}
            onChange={(event) => { setConfirmPassword(event.target.value); setStatus(""); }}
            placeholder="Enter your password again"
            required
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
          />
        </label>
        <button className="auth-submit-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
        {status && <p className={isError ? "auth-form-status error" : "auth-form-status"} role={isError ? "alert" : "status"}>{status}</p>}
      </form>
      <p className="auth-switch-link">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthLayout>
  );
}

export default SignupPage;
