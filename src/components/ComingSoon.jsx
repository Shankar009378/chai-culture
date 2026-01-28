import { useState } from "react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <main className="container">
      <img src="/logo.png" alt="Chai Culture Logo" className="logo" />

      <h1>Brew the Royal Tradition</h1>

      <p className="description">
        Chai Culture brings you premium instant chai inspired by royal Indian
        households — rich flavors, timeless recipes, and a heritage steeped in
        warmth and elegance.
      </p>

      <div className="launch-badge">Launching Soon</div>

      {!submitted ? (
        <form className="email-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Notify Me</button>
        </form>
      ) : (
        <p className="success-message">
          Thank you! You’ll be the first to know ☕
        </p>
      )}

      <div className="socials">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <img src="/icons/instagram.png" alt="Instagram" />
        </a>

        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <img src="/icons/twitter.png" alt="Twitter" />
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <img src="/icons/linkedin.png" alt="LinkedIn" />
        </a>
      </div>
    </main>
  );
}
