const { MessageFlags } = require("discord.js");
const { getCommandHandlers } = require("../commands");
const { isStaff } = require("../permissions");
const logger = require("../../utils/logger");

const handlers = getCommandHandlers();

async function onInteractionCreate(interaction) {
  if (!interaction.isChatInputCommand()) return;

  const handler = handlers.get(interaction.commandName);

  if (!handler) {
    await interaction.reply({
      content: "Comando no reconocido por el bot.",
      flags: MessageFlags.Ephemeral
    });
    return;
  }

  if (handler.staffOnly && !isStaff(interaction)) {
    await interaction.reply({
      content: "No tienes permiso para usar este comando.",
      flags: MessageFlags.Ephemeral
    });
    return;
  }

  try {
    await handler.execute(interaction);
  } catch (error) {
    logger.error(`Error executing /${interaction.commandName}`, error);

    const payload = {
      content: "Ocurrio un error ejecutando este comando.",
      flags: MessageFlags.Ephemeral
    };

    if (interaction.deferred || interaction.replied) {
      await interaction.editReply(payload).catch(() => null);
      return;
    }

    await interaction.reply(payload).catch(() => null);
  }
}

module.exports = {
  onInteractionCreate
};
