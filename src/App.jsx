import LoginForm from "./components/LoginForm.jsx";

export default function App() {
  return (
    <main className="page-shell">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Digital workspace</p>
        <h1 id="page-title">
          Welcome back to your <span>creative flow.</span>
        </h1>
        <p className="intro-copy">
          A polished React login experience with validation, responsive design,
          and clear interaction states.
        </p>

        <div className="feature-list" aria-label="Application features">
          <div>
            <strong>Fast</strong>
            <span>Instant feedback</span>
          </div>
          <div>
            <strong>Clear</strong>
            <span>Helpful validation</span>
          </div>
          <div>
            <strong>Safe</strong>
            <span>Password visibility control</span>
          </div>
        </div>
      </section>

      <LoginForm />
    </main>
  );
}
