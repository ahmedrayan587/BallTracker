import { Link } from "react-router-dom";
import { useLeague } from "../context/LeagueContext";

// PlayerCard Component
      export default function PlayerCard({ player, onCompare, isCompared }){
        const { setPlayerName } = useLeague();
        return (
          <div className="player-card bg-[var(--secondary-color)] rounded-xl shadow-md p-6 fade-in">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-[#fdfcf3]">{player.Name}</h3>
                <p className="text-[#fdfae5]">{player.Team} • {player.Position}</p>
                <p className="text-sm text-[#fef8d6]">| {player.Age} Years Old</p>
              </div>
              <div className="flex justify-end items-center flex-col">
                <button
                  onClick={() => onCompare(player)}
                  className={`p-2 w-28 text-center rounded m-1 text-[var(--secondary-color)] cursor-pointer ${isCompared ? 'bg-[var(--text-color)]/70' : 'bg-[var(--text-color)] hover:bg-[var(--text-color)]/70'}`}
                  title={isCompared ? "Remove from comparison" : "Add to comparison"}
                >
                  {isCompared ? '✓ Compared' : '+ Compare'}
                </button>
                <Link
                  to='/player'
                  onClick={()=>{setPlayerName(player.Name)}}
                  className='p-2 w-28 text-center rounded m-1 cursor-pointer bg-[var(--text-color)] text-[var(--secondary-color)] hover:bg-[var(--text-color)]/70'
                >
                  More Details
                </Link>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs text-blue-600">Goals</p>
                <p className="text-2xl font-bold text-blue-800">{player.Goals}</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-xs text-green-600">Assists</p>
                <p className="text-2xl font-bold text-green-800">{player.Assists}</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-xs text-purple-600">Expected Goals</p>
                <p className="text-2xl font-bold text-purple-800">{player.xG}</p>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg">
                <p className="text-xs text-orange-600">Minutes Played</p>
                <p className="text-2xl font-bold text-orange-800">{player.Min}</p>
              </div>
            </div>
          </div>
        );
      };
