const redis = require("redis");

const client = redis.createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});

client.on("error", (err) => {
  console.log("Redis Error", err);
});

const connectRedis = async () => {
  await client.connect();

  console.log("Redis Connected");
};

module.exports = {
  client,
  connectRedis,
};