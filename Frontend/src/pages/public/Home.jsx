
import { Link } from "react-router-dom";
import {
  ClipboardList,
  BarChart3,
  Share2,
  Users
} from "lucide-react";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Welcome to Survey Generator</h1>

        <p>
          Create, manage, publish and share surveys easily.
          Collect responses and analyze your survey results.
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="primary-btn">
            Get Started
          </Link>

          <Link to="/login" className="secondary-btn">
            Login
          </Link>
        </div>
      </section>

      <section className="features-section">
        <h2>Our Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <ClipboardList size={35} />
            <h3>Create Surveys</h3>
            <p>Create surveys with different question types.</p>
          </div>

          <div className="feature-card">
            <Share2 size={35} />
            <h3>Share Surveys</h3>
            <p>Publish and share your survey link.</p>
          </div>

          <div className="feature-card">
            <Users size={35} />
            <h3>Collect Responses</h3>
            <p>Collect responses from survey participants.</p>
          </div>

          <div className="feature-card">
            <BarChart3 size={35} />
            <h3>View Reports</h3>
            <p>Analyze responses and view survey reports.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
