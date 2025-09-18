import { Link } from "react-router-dom";
import { useLeague } from "../context/LeagueContext";

export default function TrendCard({player}) {
    const { setPlayerName } = useLeague();
  return (
        <Link 
            to='/player'
            onClick={()=>{
                setPlayerName(player.Name);
            }}
            className="relative group cursor-pointer overflow-hidden duration-500 w-64 h-80  text-gray-50 p-5">
            <div className="">
                <img className="group-hover:scale-110 w-full h-60 duration-500 rounded object-cover object-top" src={player.Image} />
                <div className="absolute w-56 left-0 p-5 -bottom-16 duration-500 group-hover:-translate-y-12" >
                    <div className="absolute -z-10 left-0 w-64 h-28 opacity-0 duration-500 group-hover:opacity-80 group-hover:bg-[var(--main-color)] " ></div>
                    <span className="text-[18px] font-bold">{player.Name}</span>
                    <p className="group-hover:opacity-100 w-56 duration-500 opacity-0">
                        Goals: {player.Goals}| Assists: {player.Assists}| xG: {player.xG}| xAG: {player.xAG}
                    </p>
                </div>
            </div>
        </Link>
  )
}
