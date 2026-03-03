"use server";

let client = null;

async function getClient() {
  if (!client) {
    const { createClient } = await import("redis");
    client = createClient({
      username: "default",
      password: process.env.REDIS_password,
      socket: {
        host: process.env.REDIS_host,
        port: process.env.REDIS_port,
      },
    });

    client.on("error", (err) => console.log("Redis Client Error", err));

    if (!client.isOpen) {
      await client.connect();
    }
  }
  return client;
}

export { getClient };
