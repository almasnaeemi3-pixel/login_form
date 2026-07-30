import { useState } from "react";

const DEMO_EMAIL = "demo@react.dev";
const DEMO_PASSWORD = "Password123!";

const initialFields = {
  email: "",
  password: "",
};

function validate(fields) {
  const errors = {};

  if (!fields.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.password) {
    errors.password = "Enter your password.";
  } else if (fields.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  return errors;
}

export default function LoginForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setStatus({ type: "idle", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate(fields);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Checking your details…" });
    await new Promise((resolve) => window.setTimeout(resolve, 900));

    if (
      fields.email.trim().toLowerCase() === DEMO_EMAIL &&
      fields.password === DEMO_PASSWORD
    ) {
      setStatus({
        type: "success",
        message: "Login successful. Welcome back!",
      });
      return;
    }

    setStatus({
      type: "error",
      message: "Incorrect demo email or password. Try the credentials below.",
    });
  };

  const isLoading = status.type === "loading";

  return (
    <section className="login-card" aria-labelledby="login-title">
      <div className="card-heading">
        <p className="eyebrow">Member access</p>
        <h2 id="login-title">Sign in</h2>
        <p>Enter your details to continue.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <div className={`input-shell ${errors.email ? "has-error" : ""}`}>
            <span aria-hidden="true">@</span>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={fields.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </div>
          {errors.email && (
            <p className="field-error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <div className="label-row">
            <label htmlFor="password">Password</label>
            <button
              className="text-button"
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-pressed={showPassword}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className={`input-shell ${errors.password ? "has-error" : ""}`}>
            <span aria-hidden="true">•</span>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="At least 8 characters"
              value={fields.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
          </div>
          {errors.password && (
            <p className="field-error" id="password-error">
              {errors.password}
            </p>
          )}
        </div>

        <button className="submit-button" type="submit" disabled={isLoading}>
          {isLoading && <span className="spinner" aria-hidden="true" />}
          {isLoading ? "Signing in…" : "Sign in"}
        </button>

        {status.type !== "idle" && status.type !== "loading" && (
          <p className={`form-status ${status.type}`} role="status">
            {status.message}
          </p>
        )}
      </form>

      <aside className="demo-note">
        <strong>Demo credentials</strong>
        <code>{DEMO_EMAIL}</code>
        <code>{DEMO_PASSWORD}</code>
      </aside>

      <p className="security-note">
        Demo only—connect this form to a secure server for real authentication.
      </p>
    </section>
  );
}
