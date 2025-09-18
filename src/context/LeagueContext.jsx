import { createContext, useContext, useState } from "react";

// Create context
const LeagueContext = createContext();

// Provider component
export function LeagueProvider({ children }) {
  const [leagueName, setLeagueName] = useState('Premier_League');
  const [playerName, setPlayerName] = useState("Mohamed Salah");
  const [activeLink, setActiveLink] = useState('Home');

  return (
    <LeagueContext.Provider value={{ leagueName, setLeagueName, playerName, setPlayerName, activeLink, setActiveLink }}>
      {children}
    </LeagueContext.Provider>
  );
}

// Custom hook (easier usage)
export function useLeague() {
  return useContext(LeagueContext);
}
