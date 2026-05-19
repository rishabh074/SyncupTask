import { useState } from "react";
import axios from "axios";

export default function Admin() {
  const [message, setMessage] = useState("");

  const submitFeed = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/feed", {
        message,
      });

      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Admin Page
      </h1>

      <form onSubmit={submitFeed}>
        <input
          type="text"
          placeholder="Enter feed"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-3 w-full mb-4"
        />

        <button
          type="submit"
          className="bg-black text-white px-5 py-3 rounded"
        >
          Add Feed
        </button>
      </form>
    </div>
  );
}