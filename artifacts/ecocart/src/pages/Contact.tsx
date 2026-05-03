import { useState } from "react";

// Customer Service Contact Form — client-side validation only
// No messages are sent or stored

const inquiryTypes = [
  { value: "", label: "— Select inquiry type —" },
  { value: "product_inquiry",      label: "Product Inquiry" },
  { value: "delivery_issue",       label: "Delivery Issue" },
  { value: "return_refund",        label: "Return or Refund" },
  { value: "sustainability_question", label: "Sustainability Question" },
  { value: "general_support",      label: "General Support" },
];

// Email validation
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

interface ContactFields {
  fullName: string;
  email: string;
  orderNumber: string;
  inquiryType: string;
  message: string;
}

export default function Contact() {
  const [fields, setFields] = useState<ContactFields>({
    fullName: "",
    email: "",
    orderNumber: "",
    inquiryType: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFields, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof ContactFields, value: string) {
    setFields(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  // Client-side JavaScript validation
  function validate(): boolean {
    const newErrors: Partial<Record<keyof ContactFields, string>> = {};

    if (!fields.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!fields.email) {
      newErrors.email = "Email address is required.";
    } else if (!isValidEmail(fields.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!fields.inquiryType) {
      newErrors.inquiryType = "Please select an inquiry type.";
    }

    if (!fields.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (fields.message.trim().length < 10) {
      newErrors.message = "Please provide more detail (at least 10 characters).";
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
    setFields({ fullName: "", email: "", orderNumber: "", inquiryType: "", message: "" });
    setErrors({});
    setSubmitted(false);
  }

  return (
    <main style={{ paddingBottom: "4rem" }}>
      {/* Page header */}
      <div className="hero-gradient" style={{ padding: "3.5rem 1.25rem 3rem", textAlign: "center", color: "white" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
          Contact Customer Service
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", maxWidth: 480, margin: "0 auto" }}>
          Have a question about our eco-friendly products? We're here to help.
        </p>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2.5rem 1.25rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem", alignItems: "start" }}>

        {/* Contact info sidebar */}
        <aside aria-label="Contact information">
          <div className="eco-card">
            <h2 style={{ fontSize: "1.1rem", color: "hsl(148 40% 12%)", marginBottom: "1.25rem" }}>
              Get In Touch
            </h2>
            {[
              { emoji: "📧", title: "Email", value: "support@ecocart.example.com", sub: "We respond within 24 hours" },
              { emoji: "📞", title: "Phone", value: "+61 3 0000 0000", sub: "Mon–Fri, 9am–5pm AEST" },
              { emoji: "📍", title: "Address", value: "Sustainable Street, Green City", sub: "Melbourne, VIC 3000, Australia" },
              { emoji: "⏰", title: "Hours", value: "Mon–Fri: 9am–5pm AEST", sub: "Sat: 10am–2pm AEST" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "0.85rem", marginBottom: "1.25rem" }}>
                <div style={{ fontSize: "1.5rem", lineHeight: 1 }} aria-hidden="true">{item.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, color: "hsl(148 40% 15%)", fontSize: "0.9rem" }}>{item.title}</div>
                  <div style={{ color: "hsl(148 20% 35%)", fontSize: "0.88rem", marginTop: "0.15rem" }}>{item.value}</div>
                  <div style={{ color: "hsl(148 20% 55%)", fontSize: "0.8rem", marginTop: "0.1rem" }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ quick links */}
          <div className="eco-card" style={{ marginTop: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", color: "hsl(148 40% 12%)", marginBottom: "1rem" }}>
              Common Questions
            </h3>
            {[
              "Are all products certified eco-friendly?",
              "How do I track my order?",
              "What is your return policy?",
              "Do you ship internationally?",
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => alert("This is a front-end prototype. FAQ functionality is not implemented.")}
                style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", borderBottom: i < 3 ? "1px solid hsl(148 20% 92%)" : "none", padding: "0.65rem 0", color: "hsl(148 40% 25%)", fontSize: "0.86rem", cursor: "pointer", transition: "color 0.2s", fontFamily: "Poppins, sans-serif" }}
                onMouseEnter={e => (e.currentTarget.style.color = "hsl(148 55% 28%)")}
                onMouseLeave={e => (e.currentTarget.style.color = "hsl(148 40% 25%)")}
              >
                💬 {q}
              </button>
            ))}
          </div>
        </aside>

        {/* Contact form */}
        <section aria-labelledby="contact-form-heading">
          {submitted ? (
            <div className="eco-card" style={{ padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }} aria-hidden="true">✅</div>
              <div className="success-message" role="alert" aria-live="assertive" style={{ textAlign: "left" }}>
                <strong>Thank you for contacting EcoCart!</strong>
                <p style={{ marginTop: "0.5rem", fontWeight: 400, lineHeight: 1.7 }}>
                  This is a front-end prototype, so no message has been sent or stored.
                  In a real application, a member of our team would respond within 24 hours.
                </p>
              </div>
              <div className="info-box" style={{ marginTop: "1rem", textAlign: "left" }}>
                <strong>Privacy Statement:</strong> Your personal information would only be used to respond to your inquiry.
                This prototype does not store or share customer data.
              </div>
              <button className="btn-eco" onClick={handleReset} style={{ marginTop: "1.5rem", display: "block", width: "100%", textAlign: "center" }}>
                Submit Another Enquiry (Demo)
              </button>
            </div>
          ) : (
            <div className="eco-card" style={{ padding: "2rem" }}>
              <h2 id="contact-form-heading" style={{ fontSize: "1.2rem", color: "hsl(148 40% 12%)", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span aria-hidden="true">💬</span> Send Us a Message
              </h2>
              <div className="info-box" style={{ marginBottom: "1.5rem" }}>
                <strong>Prototype:</strong> This form is for demonstration only. No data is sent or stored.
              </div>

              <form onSubmit={handleSubmit} noValidate aria-label="Customer service contact form">

                {/* Full Name */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="contactName" className="eco-label">
                    Full Name <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    className={`eco-input${errors.fullName ? " error" : ""}`}
                    value={fields.fullName}
                    onChange={e => update("fullName", e.target.value)}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    aria-required="true"
                    aria-describedby={errors.fullName ? "cname-error" : undefined}
                  />
                  {errors.fullName && <p id="cname-error" className="form-error" role="alert">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="contactEmail" className="eco-label">
                    Email Address <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    className={`eco-input${errors.email ? " error" : ""}`}
                    value={fields.email}
                    onChange={e => update("email", e.target.value)}
                    placeholder="jane@example.com"
                    autoComplete="email"
                    aria-required="true"
                    aria-describedby={errors.email ? "cemail-error" : undefined}
                  />
                  {errors.email && <p id="cemail-error" className="form-error" role="alert">{errors.email}</p>}
                </div>

                {/* Order Number (optional) */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="orderNumber" className="eco-label">
                    Order Number <span style={{ color: "hsl(148 20% 55%)", fontWeight: 400 }}>(optional)</span>
                  </label>
                  <input
                    id="orderNumber"
                    type="text"
                    className="eco-input"
                    value={fields.orderNumber}
                    onChange={e => update("orderNumber", e.target.value)}
                    placeholder="e.g. EC-00123"
                    aria-describedby="orderNumber-help"
                  />
                  <p id="orderNumber-help" style={{ fontSize: "0.8rem", color: "hsl(148 20% 50%)", marginTop: "0.25rem" }}>
                    If your query relates to a specific order, enter the order number here.
                  </p>
                </div>

                {/* Inquiry Type */}
                <div style={{ marginBottom: "1.2rem" }}>
                  <label htmlFor="inquiryType" className="eco-label">
                    Inquiry Type <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <select
                    id="inquiryType"
                    className={`eco-input${errors.inquiryType ? " error" : ""}`}
                    value={fields.inquiryType}
                    onChange={e => update("inquiryType", e.target.value)}
                    aria-required="true"
                    aria-describedby={errors.inquiryType ? "inquiry-error" : undefined}
                  >
                    {inquiryTypes.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  {errors.inquiryType && <p id="inquiry-error" className="form-error" role="alert">{errors.inquiryType}</p>}
                </div>

                {/* Message */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="message" className="eco-label">
                    Message <span style={{ color: "hsl(0 72% 51%)" }} aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    className={`eco-input${errors.message ? " error" : ""}`}
                    value={fields.message}
                    onChange={e => update("message", e.target.value)}
                    placeholder="Describe your question or concern in as much detail as possible..."
                    rows={5}
                    aria-required="true"
                    aria-describedby={errors.message ? "message-error" : "message-help"}
                    style={{ resize: "vertical", fontFamily: "Poppins, sans-serif" }}
                  />
                  {errors.message
                    ? <p id="message-error" className="form-error" role="alert">{errors.message}</p>
                    : <p id="message-help" style={{ fontSize: "0.8rem", color: "hsl(148 20% 50%)", marginTop: "0.25rem" }}>
                        Please include as much relevant detail as possible.
                      </p>
                  }
                </div>

                <p style={{ color: "hsl(0 72% 51%)", fontSize: "0.8rem", marginBottom: "1.25rem" }}>
                  <span aria-hidden="true">*</span> Required fields
                </p>

                <button type="submit" className="btn-eco" style={{ width: "100%", textAlign: "center", fontSize: "1rem", padding: "0.9rem" }}>
                  Send Message
                </button>
              </form>

              {/* Privacy statement */}
              <div className="info-box" style={{ marginTop: "1.25rem" }}>
                <strong>Privacy Statement:</strong> Your personal information would only be used to respond to your inquiry.
                This prototype does not store or share customer data.
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
