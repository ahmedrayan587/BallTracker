import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function PlayerComparison({ players, onRemovePlayer }) {
  if (players.length === 0) return <></>;

  const colors = [
    { bg: "rgba(0, 166, 62, 0.05)", border: "rgb(0, 166, 62)" },
    { bg: "rgba(245, 74, 0, 0.05)", border: "rgb(245, 74, 0)" },
    { bg: "rgba(110, 17, 176, 0.05)", border: "rgb(110, 17, 176)" },
    { bg: "rgba(255, 206, 86, 0.05)", border: "rgb(255, 206, 86)" },
    { bg: "rgba(153, 102, 255, 0.05)", border: "rgb(153, 102, 255)" },
    { bg: "rgba(255, 159, 64, 0.05)", border: "rgb(255, 159, 64)" },
  ];

  // Split stats into 3 groups
  const attackingLabels = ["Goals", "Assists", "xG", "xA", "Dribbles"];
  const shottingLabels = [
    "Shots",
    "TargetShots",
    "AverageDistance",
    "FreeKicks",
  ];
  const passingLabels = [
    "KeyPasses",
    "ProgressivePasses",
    "SuccessfulPasses",
    "TotalPasses",
  ];
  const defendingLabels = [
    "SuccessfulTackles",
    "Interceptions",
    "Clearances",
    "Blocks",
  ];

  // Helper function to build dataset per chart
  const buildChartData = (labels, valueSelector) => ({
    labels,
    datasets: players.map((player, idx) => {
      const color = colors[idx % colors.length];
      const data = valueSelector(player);

      return {
        label: player.Name + " | " + player.Season + " | " + player.Team,
        data,
        fill: true,
        backgroundColor: color.bg,
        borderColor: color.border,
        pointBackgroundColor: color.border,
        pointBorderColor: "#fff",
      };
    }),
  });

  const attackingData = buildChartData(attackingLabels, (p) => [
    p.Goals,
    p.Assists,
    p.xG,
    p.xAG,
    p.SuccessfulTakeOns,
  ]);
  const shottingData = buildChartData(shottingLabels, (p) => [
    p.Shots,
    p.TargetShots,
    p.AverageDistance,
    p.FreeKicks,
  ]);

  const passingData = buildChartData(passingLabels, (p) => [
    p.KeyPasses,
    p.ProgressivePasses,
    p.SuccessfulPasses,
    p.TotalPasses,
  ]);

  const defendingData = buildChartData(defendingLabels, (p) => [
    p.SuccessfulTackles,
    p.Interceptions,
    p.Clearances,
    p.Blocks,
  ]);

  const chartOptions = {
    elements: { line: { borderWidth: 3 } },
    scales: {
      r: {
        angleLines: { display: true },
        ticks: {
          callback: (val) => `${val.toFixed(1)}`,
        },
      },
    },
    plugins: {
      legend: { labels: { color: "black" } },
    },
  };

  return (
    <div className="bg-[var(--secondary-color)] rounded-xl shadow-md p-6 fade-in">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-[var(--text-color)]">
          Player Comparison
        </h3>
        <button
          onClick={() => onRemovePlayer("all")}
          className="text-sm text-red-500 hover:text-red-700 cursor-pointer"
        >
          Clear all
        </button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-white">
          <thead>
            <tr>
              <th className="text-left py-2 px-2">Statistic</th>
              {players.map((player) => (
                <th
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-semibold">
                      {player.Name + " | " + player.Season}
                    </span>
                    <span className="text-xs text-gray-500">{player.Team}</span>
                    <button
                      onClick={() => onRemovePlayer(player.Name)}
                      className="mt-1 text-xs text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Goals</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Goals}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Assists</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Assists}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Expected Goals (xG)</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.xG}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Expected Assists (xA)</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.xAG}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Successful Dribbles</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.SuccessfulTakeOns}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Shots</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Shots}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Target Shots</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.TargetShots}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Average Distance</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.AverageDistance}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">FreeKicks</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.FreeKicks}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Passing_Acc</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {(player.SuccessfulPasses / player.TotalPasses).toFixed(2)}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Key Passes</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.KeyPasses}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Progressive Passes</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.ProgressivePasses}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Successful Passes</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.SuccessfulPasses}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Total Passes</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.TotalPasses}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">SuccessfulTackles</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.SuccessfulTackles}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Interceptions</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Interceptions}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Clearances</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Clearances}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 px-2 font-medium">Blocks</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Blocks}
                </td>
              ))}
            </tr>
            <tr className="bg-[var(--main-color)]/50">
              <td className="py-2 px-2 font-medium">Matches</td>
              {players.map((player) => (
                <td
                  key={player.Name + player.Season}
                  className="text-center py-2 px-2"
                >
                  {player.Matches}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="overflow-x-auto">{/* Table stays the same */}</div>
      <div className="mt-8 flex justify-center items-center flex-wrap bg-[#fefefe] rounded">
        <div className="flex justify-center items-center flex-wrap">
          <h3 className="text-center">Attacking</h3>
          <Radar data={attackingData} options={chartOptions} />
        </div>
        <div className="flex justify-center items-center flex-wrap">
          <h3 className="text-center">Shotting</h3>
          <Radar data={shottingData} options={chartOptions} />
        </div>
        <div className="flex justify-center items-center flex-wrap">
          <h3 className="text-center">Passing</h3>
          <Radar data={passingData} options={chartOptions} />
        </div>
        <div className="flex justify-center items-center flex-wrap">
          <h3 className="text-center">Defencing</h3>
          <Radar data={defendingData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
