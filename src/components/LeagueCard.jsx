import { Link } from "react-router-dom";
import { useLeague } from "../context/LeagueContext"; // adjust path

export default function LeagueCard({ leagueName, leagueSrc, leagueColor }) {
  const { setLeagueName } = useLeague();

  return (
    <Link
      to="/league"
      onClick={()=>{
        setLeagueName(leagueName);
      }}
      className="cursor-pointer w-69 h-50 m-2 rounded-2xl shadow-lg flex flex-col items-center justify-center transition-transform hover:scale-105"
      style={{ backgroundColor: leagueColor }}
    >
      <img src={leagueSrc} alt={leagueName} className="w-20 h-20 mix-blend-darken" />
    </Link>
  );
}
