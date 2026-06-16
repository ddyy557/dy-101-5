import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import LeaderboardPage from "@/pages/LeaderboardPage";
import ChallengePage from "@/pages/ChallengePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/challenge" element={<ChallengePage />} />
      </Routes>
    </Router>
  );
}
