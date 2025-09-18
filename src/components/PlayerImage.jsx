import { useEffect, useState } from "react";
import axios from "axios";
import { useLeague } from "../context/LeagueContext";

export default function PlayerImage() {
  const { playerName } = useLeague();
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);
  useEffect(()=>{
    handleSearch();
  },[playerName])
  const handleSearch = async () => {
    try {
      setError(null);
      setImage(null);

      // Step 1: Search for the player page
      const searchRes = await axios.get(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
          playerName
        )}&format=json&origin=*`
      );

      if (!searchRes.data.query.search.length) {
        setError("Player not found");
        return;
      }

      const pageTitle = searchRes.data.query.search[0].title;

      // Step 2: Get image from the found page
      const imageRes = await axios.get(
        `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
          pageTitle
        )}&prop=pageimages&format=json&pithumbsize=500&origin=*`
      );

      const pages = imageRes.data.query.pages;
      const pageId = Object.keys(pages)[0];
      const page = pages[pageId];

      if (page.thumbnail?.source) {
        setImage(page.thumbnail.source);
      } else {
        setError("No image available for this player");
      }
    } catch (err) {
      setError("Error fetching player image");
    }
  };

  return (
    <>
      {error && <p className="text-red-500 mt-3">{error}</p>}
      {image && <img src={image} alt={playerName} className="rounded shadow w-48 my-5 mx-auto" />}
    </>
  );
}
