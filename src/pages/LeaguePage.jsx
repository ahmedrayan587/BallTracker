import { useEffect, useState } from "react";
import PlayerComparison from "../components/PlayerComparison";
import SearchBar from "../components/SearchBar";
import PlayerCard from "../components/PlayerCard";
import axios from "axios";
import { useLeague } from "../context/LeagueContext"; // adjust path
import { normalizePlayerData } from "../utils/normalizePlayerData"; // ✅ import once

export default function LeaguePage() {
        const { leagueName } = useLeague();
        const [players, setPlayers] = useState([]);
        const [filteredPlayers, setFilteredPlayers] = useState([]);
        const [comparePlayers, setComparePlayers] = useState([]);
        const [searchTerm, setSearchTerm] = useState('');
        const [filters, setFilters] = useState({
            team: "",
            position: "",
            age: "",
            season: "2024-2025",
            goals: "",
            assists: "",
        });
        //Get data 
        useEffect(() => {
            const fetchPlayers = async () => {
                try {
                    const res = await axios.get(`/${leagueName}_stats_${filters.season}.json`); // or API endpoint
                    const normalized = normalizePlayerData(res.data, filters.season);
                    setPlayers(normalized);
                    setFilteredPlayers(normalized);
                } catch (err) {
                    console.error("Error fetching players:", err);
                }
            };

            fetchPlayers();
        }, [filters.season]);
        // update filters
        const handleFilterChange = (key, value) => {
            setFilters((prev) => ({ ...prev, [key]: value }));
        };

        // apply search + filters
        useEffect(() => {
            let result = players;

            // search
            if (searchTerm) {
            result = result.filter(
                (p) =>
                p.Name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            }

            // team
            if (filters.team) {
            result = result.filter((p) =>
                p.Team.toLowerCase().includes(filters.team.toLowerCase())
            );
            }

            // position
            if (filters.position) {
            result = result.filter((p) => p.Position.includes(filters.position));
            }

            // age
            if (filters.age) {
            result = result.filter((p) => Number(p.Age) <= Number(filters.age));
            }

            // season
            if (filters.season) {
            result = result.filter((p) => p.Season === filters.season);
            }

            // goals
            if (filters.goals) {
            result = result.filter((p) => Number(p.Goals) >= Number(filters.goals));
            }

            // assists
            if (filters.assists) {
            result = result.filter((p) => Number(p.Assists) >= Number(filters.assists));
            }

            setFilteredPlayers(result);
        }, [searchTerm, filters.age, filters.assists, filters.goals, filters.position, filters.season, filters.team]);


        // Add player to comparison
        const addToCompare = (player) => {
          if (comparePlayers.length < 5 && !comparePlayers.find(p => p.Name === player.Name)) {
            setComparePlayers([...comparePlayers, player]);
          }
        };

        // Remove player from comparison
        const removeFromCompare = (playerName) => {
          if (playerName === 'all') {
            setComparePlayers([]);
          } else {
            setComparePlayers(comparePlayers.filter(player => player.Name !== playerName));
          }
        };

  return (
    <>
        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl text-[var(--text-color)] font-bold my-5 capitalize">{leagueName.replace("_"," ")+" | "+filters.season}</h2>
            </div>
            {/* Player Comparison */}
            <div className="mb-8">
            <PlayerComparison 
                players={comparePlayers} 
                onRemovePlayer={removeFromCompare} 
            />
            </div>

            {/* Search and Filters */}
            <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                filters={filters}
                onFilterChange={handleFilterChange}
            />


            {/* Players Grid */}
            <div className="mb-8">
            <h2 className="text-2xl text-[var(--text-color)] font-semibold mb-4">Players</h2>
            {filteredPlayers.length === 0 ? (
                <div className="bg-[#3d391c] rounded-xl shadow-md p-8 text-center">
                <p className="text-[var(--text-color)]">No players found matching your filters.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlayers.map(player => (
                    <PlayerCard 
                    key={`${player.Name}-${player.Team}-${player.Season}`} 
                    player={player} 
                    onCompare={addToCompare}
                    isCompared={comparePlayers.some(p => p.Name === player.Name)}
                    />
                ))}
                </div>
            )}
            </div>
        </main>
    </>
  )
}
