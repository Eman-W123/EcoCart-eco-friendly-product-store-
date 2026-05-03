import { useState } from "react";

// Customer Registration Form — design prototype, client-side validation only
// No data is stored, submitted, or processed

const productCategories = [
  { value: "", label: "— Select a category —" },
  { value: "reusable", label: "Reusable Products" },
  { value: "biodegradable", label: "Biodegradable Products" },
  { value: "organic", label: "Organic Lifestyle Products" },
  { value: "recycled", label: "Recycled Products" },
  { value: "solar", label: "Solar & Renewable Energy" },
  { value: "garden", label: "Garden & Outdoor" },
];

// Email validation helper
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validation helper (optional field)
function isValidPhone(phone: string): boolean {
  return phone === "" || /^[\d\s\+\-\(\)]{7,20}$/.test(phone);
}

interface FormFields {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  preferredCategory: string;
  privacyAgreed: boolean;
}

export default function Register() {
  const [fields, setFields] = useState<FormFields>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    preferredCategory: "",
    privacyAgreed: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormFields, value: string | boolean) {
    setFields(prev => ({ ...prev, [field]: value }));
    // Clear error on change
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  // Client-side JavaScript validation
  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormFields, string>> = {};

    if (!fields.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (fields.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    if (!fields.email) {
      newErrors.email = "Email address is required.";
    } else if (!isValidEmail(fields.email)) {
      newErrors.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (fields.phone && !isValidPhone(fields.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!fields.password) {
      newErrors.password = "Password is required.";
    } else if (fields.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long.";
    }

    if (!fields.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (fields.password !== fields.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match. Please try again.";
    }

    if (!fields.privacyAgreed) {
      newErrors.privacyAgreed = "You must agree to the Privacy Policy to continue.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleReset() {
    setFields({ fullName: "", email: "", phone: "", password: "", confirmPassword: "", preferredCategory: "", privacyAgreed: false });
    setErrors({});
    setSubmitted(false);
  }

  return (
    <main style={{ paddingBottom: "4rem" }}>
      {/* Page header */}
      <div className="hero-gradient" style={{ padding: "3.5rem 1.25rem 3rem", textAlign: "center", color: "white" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
          Create Your Account
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", maxWidth: 480, margin: "0 auto" }}>
          Join the EcoCart community and start shopping sustainably today.
        </p>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "2.5rem 1.25rem" }}>

        {/* Success message */}
        {submitted ? (
          <div>
            <div className="success-message" role="alert" aria-live="assertive">
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }} aria-hidden="true">✅</div>
              <strong>Registration form validated successfully!</strong>
              <p style={{ marginTop: "0.5rem", fontWeight: 400, lineHeight: 1.7 }}>
                This prototype does not store personal data. In a real application, your account would now be created securely.
              </p>
            </div>
            <div className="info-box" style={{ marginTop: "1rem" }}>
              <strong>Privacy Notice:</strong> EcoCart only collects necessary information in this prototype design.
              No data is stored, shared, or processed.
            </div>
            <button className="btn-eco" onClick={handleReset} style={{ marginTop: "1.5rem", display: "block", width: "100%", textAlign: "center" }}>
              Register Another Account (Demo)
            </button>
          </div>
        ) : (
          <>
            {/* Privacy notice */}
            <div className="info-box" style={{ marginBottom: "1.5rem" }}>
              <strong>Prototype Notice:</strong> This is a front-end prototype. No personal data will be stored, submitted, or shared.
              This form is for ICT101 assessment demonstration only.
            </div>

            <div className="eco-card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", color: "hsl(148 40% 12%)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span aria-hidden="true">🌿</span> Customer Registration
              </h2>

              <form onSubmit={handleSubmit} noValidate aria-label="Customer registration form">

                {/* Full Name */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="fullName" className="eco-label">
                    Full Name <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    className={`eco-input${errors.fullName ? " error" : ""}`}
                    value={fields.fullName}
                    onChange={e => update("fullName", e.target.value)}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    aria-required="true"
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  />
                  {errors.fullName && <p id="fullName-error" className="form-error" role="alert">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="email" className="eco-label">
                    Email Address <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`eco-input${errors.email ? " error" : ""}`}
                    value={fields.email}
                    onChange={e => update("email", e.target.value)}
                    placeholder="jane@example.com"
                    autoComplete="email"
                    aria-required="true"
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && <p id="email-error" className="form-error" role="alert">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="phone" className="eco-label">
                    Phone Number <span style={{ color: "hsl(148 20% 55%)", fontWeight: 400 }}>(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={`eco-input${errors.phone ? " error" : ""}`}
                    value={fields.phone}
                    onChange={e => update("phone", e.target.value)}
                    placeholder="+61 400 000 000"
                    autoComplete="tel"
                    aria-describedby={errors.phone ? "phone-error" : "phone-help"}
                  />
                  {errors.phone
                    ? <p id="phone-error" className="form-error" role="alert">{errors.phone}</p>
                    : <p id="phone-help" style={{ fontSize: "0.8rem", color: "hsl(148 20% 50%)", marginTop: "0.25rem" }}>
                        We will only use this to contact you about your orders.
                      </p>
                  }
                </div>

                {/* Password */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="password" className="eco-label">
                    Password <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="password"
                    type="password"
                    className={`eco-input${errors.password ? " error" : ""}`}
                    value={fields.password}
                    onChange={e => update("password", e.target.value)}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    aria-required="true"
                    aria-describedby={errors.password ? "password-error" : "password-help"}
                  />
                  {errors.password
                    ? <p id="password-error" className="form-error" role="alert">{errors.password}</p>
                    : <p id="password-help" style={{ fontSize: "0.8rem", color: "hsl(148 20% 50%)", marginTop: "0.25rem" }}>
                        Minimum 8 characters. In a real app, use a strong, unique password.
                      </p>
                  }
                </div>

                {/* Confirm Password */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="confirmPassword" className="eco-label">
                    Confirm Password <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    className={`eco-input${errors.confirmPassword ? " error" : ""}`}
                    value={fields.confirmPassword}
                    onChange={e => update("confirmPassword", e.target.value)}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    aria-required="true"
                    aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
                  />
                  {errors.confirmPassword && (
                    <p id="confirmPassword-error" className="form-error" role="alert">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Preferred Category */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="preferredCategory" className="eco-label">
                    Preferred Product Category <span style={{ color: "hsl(148 20% 55%)", fontWeight: 400 }}>(optional)</span>
                  </label>
                  <select
                    id="preferredCategory"
                    className="eco-input"
                    value={fields.preferredCategory}
                    onChange={e => update("preferredCategory", e.target.value)}
                  >
                    {productCategories.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Privacy Checkbox */}
                <div style={{ marginBottom: "1.75rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <input
                      id="privacyAgreed"
                      type="checkbox"
                      checked={fields.privacyAgreed}
                      onChange={e => update("privacyAgreed", e.target.checked)}
                      aria-required="true"
                      aria-describedby={errors.privacyAgreed ? "privacy-error" : undefined}
                      style={{ marginTop: "0.2rem", width: 18, height: 18, accentColor: "hsl(148, 55%, 36%)", flexShrink: 0, cursor: "pointer" }}
                    />
                    <label htmlFor="privacyAgreed" style={{ fontSize: "0.88rem", color: "hsl(148 30% 25%)", lineHeight: 1.65, cursor: "pointer" }}>
                      I agree to the <span style={{ color: "hsl(148 55% 30%)", fontWeight: 600 }}>Privacy Policy</span> and understand this is a prototype form.
                      I acknowledge that <strong>no personal data is stored or submitted</strong> in this demonstration.
                    </label>
                  </div>
                  {errors.privacyAgreed && (
                    <p id="privacy-error" className="form-error" role="alert" style={{ marginTop: "0.4rem" }}>{errors.privacyAgreed}</p>
                  )}
                </div>

                <p style={{ color: "hsl(0 72% 51%)", fontSize: "0.8rem", marginBottom: "1.25rem" }}>
                  <span aria-hidden="true">*</span> Required fields
                </p>

                <button type="submit" className="btn-eco" style={{ width: "100%", textAlign: "center", fontSize: "1rem", padding: "0.9rem" }}>
                  Create Account
                </button>
              </form>
            </div>

            {/* Privacy notice */}
            <div className="info-box" style={{ marginTop: "1.25rem" }}>
              <strong>Privacy Notice:</strong> EcoCart only collects necessary information in this prototype design.
              No data is stored, shared, or processed. This form exists for ICT101 assessment demonstration only.
            </div>
          </>
        )}
      </div>
    </main>
  );
}
