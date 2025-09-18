import "./App.css";
import LeaguePage from "./pages/LeaguePage";
import { HashRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { LeagueProvider } from "./context/LeagueContext"; // adjust path
import PlayerPage from "./pages/PlayerPage";
import Header from "./components/Header";
import About from "./pages/About";
export default function App() {
  return (
    <LeagueProvider className="min-h-screen">
      <Router>
        {/* Header */}
        {/*<header className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold">Football Player Statistics</h1>
            <p className="text-blue-100">Analyze, filter, and compare player performance data</p>
          </div>
        </header>*/}
        <Header />
        <div className="mt-14 -mb-3 min-h-dvh bg-[var(--main-color)]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/league" element={<LeaguePage />} />
            <Route path="/player" element={<PlayerPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        {/* Footer */}
        <footer className="bg-[var(--main-color)] text-[var(--text-color)] border-t border-solid border-t-[#8f8a60] py-4">
          <div className="container mx-auto px-4 text-center">
            <p>BallTracker &copy; {new Date().getFullYear()}</p>
          </div>
        </footer>
      </Router>
    </LeagueProvider>
  );
}
