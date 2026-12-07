import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";

function Home() {
  const navigate = useNavigate();

  function handleSearch(topic) {
    navigate("/learn", {
      state: { topic: topic }
    });
  }

  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2>🧠 FlowMind AI</h2>

        <div>
          <a href="/">Home</a>
          <a href="#features">Features</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>
          Learn Anything.
          <br />
          Understand Everything.
        </h1>

        <p>
          Turn any topic into an interactive learning journey.
        </p>

        <SearchBar
          heading="What do you want to learn?"
          placeholder="Enter a topic..."
          buttonText="Explore Topic"
          onSearch={handleSearch}
        />
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2>What You Can Do With FlowMind AI</h2>

        <div className="feature-list">

          <div className="feature-card">
            <h3>📚 Learn Any Topic</h3>
            <p>
              Explore programming, science, history and much more.
            </p>
          </div>

          <div className="feature-card">
            <h3>🧠 Visual Learning</h3>
            <p>
              Understand complex concepts through visual concept maps.
            </p>
          </div>

          <div className="feature-card">
            <h3>💻 Practical Examples</h3>
            <p>
              Learn with real-world examples and code explanations.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎯 Test Your Knowledge</h3>
            <p>
              Practice quizzes and track your learning progress.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;