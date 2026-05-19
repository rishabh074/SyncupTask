const Feed = require("../models/Feed");
const { client } = require("../config/redis");

const getFeeds = async (req, res) => {
  try {
    // check cache first
    const cachedFeeds = await client.get("feeds");

    if (cachedFeeds) {
      console.log("Serving from Redis Cache");

      return res.json(JSON.parse(cachedFeeds));
    }

    // fetch from mongodb
    const feeds = await Feed.find().sort({ createdAt: -1 });

    // save to redis
    await client.set("feeds", JSON.stringify(feeds));

    console.log("Serving from MongoDB");

    res.json(feeds);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createFeed = async (req, res) => {
  try {
    const feed = await Feed.create({
      message: req.body.message,
    });

    // clear old cache
    await client.del("feeds");

    // realtime socket emit
    const io = req.app.get("io");

    io.emit("new-feed", feed);

    res.status(201).json(feed);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getFeeds,
  createFeed,
};