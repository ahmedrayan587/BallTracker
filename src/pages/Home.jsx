import { useEffect, useState } from "react";
import LeagueCard from "../components/LeagueCard";
import axios from "axios";
import { normalizePlayerData } from "../utils/normalizePlayerData";
import TrendCard from "../components/TrendCard";

export default function Home() {
  const [players, setPlayers] = useState([]);
  //Get data
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.BASE_URL}/Trending.json`
        ); // or API endpoint
        const normalized = normalizePlayerData(res.data);
        setPlayers(normalized);
      } catch (err) {
        console.error("Error fetching players:", err);
      }
    };

    fetchPlayers();
  }, []);
  return (
    <div className="flex justify-center items-center flex-wrap m-3">
      <div className="w-10/12 lg:h-150 h-80 mx-auto my-8 rounded-2xl relative">
        <img
          className="w-full h-full rounded-2xl object-cover object-center brightness-90"
          src="home.png"
          alt=""
        />
        <h1 className="flex justify-between items-center absolute left-1/2 top-1/2 -translate-1/2 font-extrabold md:text-[90px] text-4xl z-10 text-[var(--text-color)] glow-text text-nowrap">
          {/*<svg className="h-8 w-8  md:h-25 md:w-25 mr-10 absolute -left-[12%] top-[58%] -translate-1/2" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
              <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>*/}
          BallTracker
        </h1>
      </div>
      <div className="flex justify-center items-center flex-wrap m-3">
        <h2 className="text-2xl font-bold my-5 text-[var(--text-color)] capitalize w-full">
          Leagues
        </h2>
        <LeagueCard
          leagueName={"Premier_League"}
          leagueSrc={"https://cdn.ssref.net/req/202508221/tlogo/fb/9.png"}
          leagueColor={"white"}
        />
        <LeagueCard
          leagueName={"La_Liga"}
          leagueSrc={"https://cdn.ssref.net/req/202508221/tlogo/fb/12.png"}
          leagueColor={"white"}
        />
        <LeagueCard
          leagueName={"Bundesliga"}
          leagueSrc={"https://cdn.ssref.net/req/202508221/tlogo/fb/20.png"}
          leagueColor={"white"}
        />
        <LeagueCard
          leagueName={"Serie_A"}
          leagueSrc={"https://cdn.ssref.net/req/202508221/tlogo/fb/11.png"}
          leagueColor={"white"}
        />
        <LeagueCard
          leagueName={"Ligue_1"}
          leagueSrc={"https://cdn.ssref.net/req/202508221/tlogo/fb/13.png"}
          leagueColor={"white"}
        />
      </div>
      <div className="flex justify-center items-center flex-wrap m-3">
        <h2 className="text-2xl font-bold my-5 text-[var(--text-color)] capitalize w-full">
          Trending 2024-2025
        </h2>
        {players.map((player) => (
          <TrendCard
            key={`${player.Name}-${player.Team}-${player.Season}`}
            player={player}
          />
        ))}
      </div>
    </div>
  );
}
