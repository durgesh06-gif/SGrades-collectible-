// Log in / register page. Replace the TODO in submit() with a real API call.
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [mode, setMode] = useState(
    location.state?.mode === "register" ? "register" : "login"
  );
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  // Header "Log in" / "Register" buttons pass a mode. location.key changes on every click,
  // so the form switches even when you are already on this page.
  useEffect(() => {
    const m = location.state?.mode;
    if (m === "register" || m === "login") switchMode(m);
  }, [location.state?.mode, location.key]);

  const validateField = (key, value, currentMode = mode, currentForm = form) => {
    const trimmed = value.trim();

    if (key === "firstName" && currentMode === "register") {
      if (!trimmed) {
        return "Please enter your first name so we know what to call you.";
      }
      if (trimmed.length < 2) {
        return "Your first name must be at least 2 characters long.";
      }
      if (!/^[A-Za-z\s'-]+$/.test(trimmed)) {
        return "First name can only contain letters, spaces, hyphens, or apostrophes.";
      }
    }

    if (key === "lastName" && currentMode === "register") {
      if (!trimmed) {
        return "Please enter your last name for bidder verification.";
      }
      if (trimmed.length < 2) {
        return "Your last name must be at least 2 characters long.";
      }
      if (!/^[A-Za-z\s'-]+$/.test(trimmed)) {
        return "Last name can only contain letters, spaces, hyphens, or apostrophes.";
      }
    }

    if (key === "email") {
      if (!trimmed) {
        return "Please enter your email address (e.g., collector@example.com).";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "That doesn't look like a valid email address. Please include '@' and a domain (e.g., name@domain.com).";
      }
    }

    if (key === "password") {
      if (!value) {
        return currentMode === "register"
          ? "Please create a password to protect your account."
          : "Please enter your password to sign in.";
      }
      if (currentMode === "register") {
        if (value.length < 8) {
          return `Your password is too short (${value.length}/8 characters). Use at least 8 characters.`;
        }
        if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
          return "Please include at least one letter and one number in your password.";
        }
      }
    }

    if (key === "confirmPassword" && currentMode === "register") {
      if (!value) {
        return "Please re-enter your password to confirm it matches.";
      }
      if (value !== currentForm.password) {
        return "Passwords do not match. Please check both password fields.";
      }
    }

    return "";
  };

  const handleChange = (k) => (e) => {
    const val = e.target.value;
    const updatedForm = { ...form, [k]: val };
    setForm(updatedForm);
    setFormError("");

    if (touched[k]) {
      setErrors((prev) => ({
        ...prev,
        [k]: validateField(k, val, mode, updatedForm),
      }));
    }

    if (k === "password" && touched.confirmPassword && mode === "register") {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateField(
          "confirmPassword",
          updatedForm.confirmPassword,
          mode,
          updatedForm
        ),
      }));
    }
  };

  const handleBlur = (k) => () => {
    setTouched((prev) => ({ ...prev, [k]: true }));
    setErrors((prev) => ({
      ...prev,
      [k]: validateField(k, form[k], mode, form),
    }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFormError("");
    setShowPassword(false);
    setErrors({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setTouched({
      firstName: false,
      lastName: false,
      email: false,
      password: false,
      confirmPassword: false,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = {
      firstName: validateField("firstName", form.firstName, mode, form),
      lastName: validateField("lastName", form.lastName, mode, form),
      email: validateField("email", form.email, mode, form),
      password: validateField("password", form.password, mode, form),
      confirmPassword: validateField("confirmPassword", form.confirmPassword, mode, form),
    };

    setErrors(nextErrors);
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setFormError(
        mode === "register"
          ? "Please review and fix the highlighted fields below before creating your account."
          : "Please correct the highlighted fields below to sign in."
      );
      return;
    }

    const displayName =
      mode === "register"
        ? `${form.firstName.trim()} ${form.lastName.trim()}`.trim()
        : form.email.trim();

    login({ name: displayName }); // TODO: replace with a real API call
    navigate(location.state?.from || "/", { replace: true });
  };

  const hasMinLen = form.password.length >= 8;
  const hasLetterAndNum = /[A-Za-z]/.test(form.password) && /[0-9]/.test(form.password);

  return (
    <div className="container py-5">
      <div className="auth-shell mx-auto">
        <div className="auth-header text-center mb-4">
          <div className="kicker mb-1">
            {mode === "register" ? "Bidder & Consignor Registration" : "Member Saleroom Access"}
          </div>
          <h1 className="h2 mb-2">
            {mode === "register" ? "Create Your Collecta Account" : "Welcome Back to Collecta"}
          </h1>
          <p className="text-muted small mb-0">
            {mode === "register"
              ? "Register to bid on authenticated graded collectibles, track watchlists, and consign lots."
              : "Sign in to manage active bids, saved lots, and consignment submissions."}
          </p>
        </div>

        <div className="card auth-card">
          <div className="card-body p-4 p-md-5">
            {location.state?.reason && (
              <div className="alert alert-info py-2 px-3 small mb-4">
                {location.state.reason}
              </div>
            )}

            <div className="auth-tabs mb-4" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={`auth-tab ${mode === "login" ? "active" : ""}`}
                onClick={() => switchMode("login")}
              >
                Log In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                className={`auth-tab ${mode === "register" ? "active" : ""}`}
                onClick={() => switchMode("register")}
              >
                Create Account
              </button>
            </div>

            {formError && (
              <div className="auth-error-banner mb-4" role="alert">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={submit} noValidate>
              {mode === "register" && (
                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label fw-medium" htmlFor="firstName">
                      First Name <span className="text-danger">*</span>
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="e.g., Jordan"
                      autoComplete="given-name"
                      className={`form-control ${
                        errors.firstName ? "is-invalid" : touched.firstName && form.firstName ? "is-valid" : ""
                      }`}
                      value={form.firstName}
                      onChange={handleChange("firstName")}
                      onBlur={handleBlur("firstName")}
                    />
                    {errors.firstName && (
                      <div className="field-error mt-1" role="alert">
                        {errors.firstName}
                      </div>
                    )}
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label fw-medium" htmlFor="lastName">
                      Last Name <span className="text-danger">*</span>
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="e.g., Vance"
                      autoComplete="family-name"
                      className={`form-control ${
                        errors.lastName ? "is-invalid" : touched.lastName && form.lastName ? "is-valid" : ""
                      }`}
                      value={form.lastName}
                      onChange={handleChange("lastName")}
                      onBlur={handleBlur("lastName")}
                    />
                    {errors.lastName && (
                      <div className="field-error mt-1" role="alert">
                        {errors.lastName}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mb-3">
                <label className="form-label fw-medium" htmlFor="email">
                  Email Address {mode === "register" && <span className="text-danger">*</span>}
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="collector@example.com"
                  autoComplete="email"
                  className={`form-control ${
                    errors.email ? "is-invalid" : touched.email && form.email ? "is-valid" : ""
                  }`}
                  value={form.email}
                  onChange={handleChange("email")}
                  onBlur={handleBlur("email")}
                />
                {errors.email && (
                  <div className="field-error mt-1" role="alert">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label fw-medium mb-0" htmlFor="pw">
                    Password {mode === "register" && <span className="text-danger">*</span>}
                  </label>
                  {mode === "login" && (
                    <a href="#/login" onClick={(e) => e.preventDefault()} className="small text-muted">
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className="input-group">
                  <input
                    id="pw"
                    type={showPassword ? "text" : "password"}
                    placeholder={mode === "register" ? "At least 8 characters with a number" : "Enter your password"}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    value={form.password}
                    onChange={handleChange("password")}
                    onBlur={handleBlur("password")}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-dark px-3"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <div className="field-error mt-1" role="alert">
                    {errors.password}
                  </div>
                )}

                {mode === "register" && (
                  <div className="pw-rules mt-2">
                    <span className={`pw-rule ${hasMinLen ? "met" : ""}`}>
                      {hasMinLen ? "✓" : "•"} 8+ characters
                    </span>
                    <span className={`pw-rule ${hasLetterAndNum ? "met" : ""}`}>
                      {hasLetterAndNum ? "✓" : "•"} Letters &amp; numbers
                    </span>
                  </div>
                )}
              </div>

              {mode === "register" && (
                <div className="mb-4">
                  <label className="form-label fw-medium" htmlFor="confirmPw">
                    Confirm Password <span className="text-danger">*</span>
                  </label>
                  <input
                    id="confirmPw"
                    type={showPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className={`form-control ${
                      errors.confirmPassword
                        ? "is-invalid"
                        : touched.confirmPassword && form.confirmPassword
                        ? "is-valid"
                        : ""
                    }`}
                    value={form.confirmPassword}
                    onChange={handleChange("confirmPassword")}
                    onBlur={handleBlur("confirmPassword")}
                  />
                  {errors.confirmPassword && (
                    <div className="field-error mt-1" role="alert">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>
              )}

              <button className="btn btn-gold auth-submit w-100 py-2 mt-1" type="submit">
                {mode === "login" ? "Sign In to Saleroom" : "Complete Registration"}
              </button>

              <div className="text-center mt-4 pt-3 border-top small text-muted">
                {mode === "login" ? (
                  <>
                    New to Collecta?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0 align-baseline small fw-semibold"
                      onClick={() => switchMode("register")}
                    >
                      Register for free bidder access
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0 align-baseline small fw-semibold"
                      onClick={() => switchMode("login")}
                    >
                      Log in here
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
