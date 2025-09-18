import { useEffect, useState } from "react";
import { useLeague } from "../context/LeagueContext";
import PlayerComparison from "../components/PlayerComparison";
import axios from "axios";
import PlayerImage from "../components/PlayerImage";
import { normalizePlayerData } from "../utils/normalizePlayerData"; // ✅ import

export default function PlayerPage() {
  const { leagueName, playerName } = useLeague();
  const [comparePlayers, setComparePlayers] = useState([]);

  // Example: all possible leagues you want to check
  const allLeagues = [
    "Premier_League",
    "La_Liga",
    "Bundesliga",
    "Serie_A",
    "Ligue_1",
  ];

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const seasons = Array.from(
          { length: 5 },
          (_, i) => `202${i}-202${i + 1}`
        );

        const responses = await Promise.all(
          seasons.map(async (season) => {
            let data = null;

            // Try main league first
            try {
              const res = await axios.get(
                `${import.meta.env.BASE_URL}/${leagueName}_stats_${season}.json`
              );
              data = normalizePlayerData(res.data, season);
            } catch (err) {
              console.warn(`No data for ${leagueName} in ${season}`, err);
            }

            // If player not found, try other leagues
            if (!data || !data.some((p) => p.Name === playerName)) {
              for (const otherLeague of allLeagues) {
                if (otherLeague === leagueName) continue; // skip main league
                try {
                  const res = await axios.get(
                    `${
                      import.meta.env.BASE_URL
                    }/${otherLeague}_stats_${season}.json`
                  );
                  const altData = normalizePlayerData(res.data, season);
                  if (altData.some((p) => p.Name === playerName)) {
                    data = altData;
                    break; // ✅ stop after finding the player
                  }
                } catch (err) {
                  console.warn(`No data for ${otherLeague} in ${season}`);
                }
              }
            }

            return {
              season,
              data,
            };
          })
        );

        // Collect only valid players
        const players = responses
          .map((res) => res.data?.find((p) => p.Name === playerName))
          .filter(Boolean);

        setComparePlayers(players);
      } catch (err) {
        console.error("Error fetching players:", err);
      }
    };

    if (playerName) {
      fetchPlayers();
    }
  }, [playerName, leagueName]);

  // Remove player from comparison
  const removeFromCompare = (playerName, season) => {
    if (playerName === "all") {
      setComparePlayers([]);
    } else {
      setComparePlayers(
        comparePlayers.filter(
          (player) => player.Name !== playerName || player.Season !== season
        )
      );
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <PlayerImage />
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold my-5 text-[var(--text-color)] capitalize">
          {playerName}
        </h2>
      </div>

      {/* Player Comparison */}
      <div className="mb-8">
        <PlayerComparison
          players={comparePlayers}
          onRemovePlayer={removeFromCompare}
        />
      </div>
    </main>
  );
}
