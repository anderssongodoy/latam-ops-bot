const { requireBotEnv } = require("./config/env");
const { createClient } = require("./discord/client");
const { onReady } = require("./discord/events/ready");
const { onInteractionCreate } = require("./discord/events/interactionCreate");
const logger = require("./utils/logger");

async function main() {
  const env = requireBotEnv();
  const client = createClient();

  client.once("clientReady", () => onReady(client));
  client.on("interactionCreate", onInteractionCreate);

  await client.login(env.discordToken);
}

main().catch(error => {
  logger.error("Fatal startup error", error);
  process.exit(1);
});
