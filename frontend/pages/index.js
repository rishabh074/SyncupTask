import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../socket";

export default function Home() {
  const [feeds, setFeeds] = useState([]);

  const fetchFeeds = async () => {
    try {
      const res = await axios.get("http://localhost:5000/feed");

      setFeeds(res.data);
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
  const loadFeeds = async () => {
    await fetchFeeds();
  };

  loadFeeds();

  socket.on("new-feed", (data) => {
    setFeeds((prev) => [data, ...prev]);
  });

  return () => {
    socket.off("new-feed");
  };
}, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Realtime Feed
      </h1>

      <div className="space-y-4">
        {feeds.map((feed) => (
          <div
            key={feed._id}
            className="border p-4 rounded shadow"
          >
            {feed.message}
          </div>
        ))}
      </div>
    </div>
  );
}