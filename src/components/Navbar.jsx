function Navbar({ darkMode, setDarkMode }) {
  return (
    <div className="top">
      <div>
        <h1>🧮 GST Calculator Pro</h1>
        <p className="subtitle">
          Fast & Accurate GST Calculation
        </p>
      </div>

      <button
        className="themeBtn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}

export default Navbar;