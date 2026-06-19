const { REST, Routes } = require("discord.js");
const { requireBotEnv } = require("../config/env");
const { getCommandDefinitions } = require("./commands");

async function deployCommands() {
  const env = requireBotEnv();
  const rest = new REST({ version: "10" }).setToken(env.discordToken);
  const commands = getCommandDefinitions().map(command => command.toJSON());

  await rest.put(
    Routes.applicationGuildCommands(env.clientId, env.guildId),
    { body: commands }
  );

  console.log(`Registered ${commands.length} slash commands.`);
}

module.exports = {
  deployCommands
};
