
import React, { useState } from "react";
import "./App.css";

const resources = [
  {
    id: 1,
    title: "Women's Rights",
    category: "Rights",
    description: "Learn about women's legal rights, equality and protection.",
    icon: "⚖️",
  },
  {
    id: 2,
    title: "Government Schemes",
    category: "Schemes",
    description: "Explore government schemes and benefits for women.",
    icon: "🏛️",
  },
  {
    id: 3,
    title: "Women Helpline",
    category: "Helplines",
    description: "Find support and emergency helpline information.",
    icon: "📞",
  },
  {
    id: 4,
    title: "Support Organizations",
    category: "Support",
    description: "Find organizations that provide guidance and assistance.",
    icon: "🤝",
  },
  {
    id: 5,
    title: "Domestic Violence Protection",
    category: "Rights",
    description: "Learn about legal protection from domestic violence.",
    icon: "🛡️",
  },
  {
    id: 6,
    title: "Education Support",
    category: "Schemes",
    description: "Discover educational support and opportunities.",
    icon: "📚",
  },
];

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);

  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [registeredUser, setRegisteredUser] = useState(null);

  const handleRegister = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      alert("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim(),
      password,
    };

    setRegisteredUser(newUser);
    setEmail(newUser.email);
    setPassword("");
    setConfirmPassword("");
    setPage("login");

    alert("Registration successful! Please login.");
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password.");
      return;
    }

    if (
      !registeredUser ||
      registeredUser.email !== email.trim() ||
      registeredUser.password !== password
    ) {
      alert("Account not found or incorrect password. Please register first.");
      return;
    }

    setUser({ name: registeredUser.name, email: registeredUser.email });
    setPassword("");
  };

  const handleLogout = () => {
    setUser(null);
    setPage("login");
    setSearch("");
    setCategory("All");
    setFavorites([]);
  };

  const filteredResources = resources.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const submitFeedback = (event) => {
    event.preventDefault();

    if (!feedback.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    alert("Thank you for your feedback!");
    setFeedback("");
    setShowFeedback(false);
  };

  // LOGIN AND REGISTER SCREEN
  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-left">
          <div className="auth-brand">💜 WomenCare</div>

          <div className="auth-welcome">
            <span className="small-heading">A SAFE SPACE FOR EVERY WOMAN</span>
            <h1>Support.<br />Empower.<br />Grow.</h1>
            <p>
              Discover your rights, explore government schemes,
              and find the support you deserve.
            </p>
            <div className="auth-illustration">👩🏻‍💼 💜</div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-card">
            <h2>
              {page === "login" ? "Welcome Back!" : "Create Your Account"}
            </h2>

            <p className="auth-subtitle">
              {page === "login"
                ? "Login to continue to WomenCare."
                : "Register to join our Women Support Portal."}
            </p>

            <div className="auth-tabs">
              <button
                className={page === "login" ? "active" : ""}
                onClick={() => setPage("login")}
                type="button"
              >
                Login
              </button>

              <button
                className={page === "register" ? "active" : ""}
                onClick={() => setPage("register")}
                type="button"
              >
                Register
              </button>
            </div>

            <form
              onSubmit={page === "login" ? handleLogin : handleRegister}
            >
              {page === "register" && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {page === "register" && (
                <div className="auth-field">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              )}

              <button className="auth-submit" type="submit">
                {page === "login" ? "Login to Portal →" : "Create Account →"}
              </button>
            </form>

            <p className="auth-switch">
              {page === "login"
                ? "Don't have an account?"
                : "Already have an account?"}
              <button
                type="button"
                onClick={() =>
                  setPage(page === "login" ? "register" : "login")
                }
              >
                {page === "login" ? " Register" : " Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // MAIN PORTAL AFTER LOGIN
  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">💜 WomenCare</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#resources">Resources</a>
          <a href="#about">About</a>
          <button className="nav-button" onClick={() => setShowFeedback(true)}>
            Contact
          </button>
          <span className="welcome-user">Hi, {user.name}</span>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tagline">A SAFE SPACE FOR EVERY WOMAN</span>
          <h1>Women Support <span>Portal</span></h1>
          <h2>Support. Empower. Grow.</h2>
          <p>
            Welcome, {user.name}! Discover your rights, government schemes,
            emergency support and useful resources.
          </p>
          <button
            className="primary-button"
            onClick={() =>
              document.getElementById("resources").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Resources →
          </button>
        </div>

        <div className="hero-art">
          <div className="hero-circle">
            <span>👩🏻‍💼</span>
            <div className="floating-heart">💗</div>
            <div className="floating-star">✨</div>
          </div>
        </div>
      </section>

      <section className="resources-section" id="resources">
        <div className="section-heading">
          <span className="small-heading">DISCOVER AND LEARN</span>
          <h2>Explore Our Resources</h2>
          <p>Find helpful information and support in one place.</p>
        </div>

        <div className="search-area">
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Rights">Women's Rights</option>
            <option value="Schemes">Government Schemes</option>
            <option value="Helplines">Helplines</option>
            <option value="Support">Support Organizations</option>
          </select>
        </div>

        <div className="resource-grid">
          {filteredResources.length > 0 ? (
            filteredResources.map((item) => (
              <div className="resource-card" key={item.id}>
                <div className="card-top">
                  <span className="resource-icon">{item.icon}</span>
                  <button
                    className="favorite-button"
                    onClick={() => toggleFavorite(item.id)}
                  >
                    {favorites.includes(item.id) ? "❤️" : "♡"}
                  </button>
                </div>

                <span className="category-label">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <button
                  className="learn-button"
                  onClick={() => setSelectedResource(item)}
                >
                  Learn More →
                </button>
              </div>
            ))
          ) : (
            <p className="no-results">No resources found.</p>
          )}
        </div>
      </section>

      <section className="emergency-section">
        <div>
          <span className="small-heading">HELP IS AVAILABLE</span>
          <h2>Need Immediate Help?</h2>
          <p>
            If you are in immediate danger in India, call 112.
            Check whether women’s helpline 181 is available in your area.
          </p>
        </div>
        <a href="tel:112" className="emergency-button">📞 Call 112</a>
      </section>

      <section className="about-section" id="about">
        <span className="small-heading">OUR PURPOSE</span>
        <h2>Empowering Women Through Information</h2>
        <p>
          WomenCare helps women discover useful resources, understand
          their rights and find support when they need it.
        </p>
        <div className="about-stats">
          <div><strong>01</strong><span>Awareness</span></div>
          <div><strong>02</strong><span>Support</span></div>
          <div><strong>03</strong><span>Empowerment</span></div>
        </div>
      </section>

      <section className="feedback-section">
        <h2>Your Voice Matters 💜</h2>
        <p>Help us improve the Women Support Portal.</p>
        <button className="primary-button" onClick={() => setShowFeedback(true)}>
          Give Feedback
        </button>
      </section>

      <footer>
        <h3>💜 WomenCare</h3>
        <p>Support. Empower. Grow.</p>
        <p>© 2026 Women Support Portal. All rights reserved.</p>
      </footer>

      {selectedResource && (
        <div className="modal-overlay" onClick={() => setSelectedResource(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedResource(null)}>
              ×
            </button>
            <span className="resource-icon">{selectedResource.icon}</span>
            <h2>{selectedResource.title}</h2>
            <p>{selectedResource.description}</p>
            <p>Visit official government and support organization websites
              for verified information.</p>
          </div>
        </div>
      )}

      {showFeedback && (
        <div className="modal-overlay" onClick={() => setShowFeedback(false)}>
          <form
            className="modal feedback-modal"
            onSubmit={submitFeedback}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="close-button" onClick={() => setShowFeedback(false)}>
              ×
            </button>
            <h2>Share Your Feedback</h2>
            <textarea
              placeholder="Write your feedback here..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
            <button type="submit" className="primary-button">Submit Feedback</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
