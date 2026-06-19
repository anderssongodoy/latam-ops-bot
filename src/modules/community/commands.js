const { EmbedBuilder, MessageFlags, SlashCommandBuilder } = require("discord.js");
const { staffPermission } = require("../../discord/permissions");
const service = require("./service");

const commands = [
  new SlashCommandBuilder()
    .setName("stats-general")
    .setDescription("Muestra estadisticas generales de comunidad.")
    .setDefaultMemberPermissions(staffPermission)
];

const handlers = {
  "stats-general": {
    staffOnly: true,
    execute: async interaction => {
      const stats = service.getGeneralStats(interaction.guildId);

      const embed = new EmbedBuilder()
        .setColor(0x00bcd4)
        .setTitle("Estadisticas generales")
        .addFields(
          { name: "Usuarios registrados", value: String(stats.totalUsers), inline: true },
          { name: "Usuarios dentro", value: String(stats.insideUsers), inline: true },
          { name: "Nuevos hoy", value: String(stats.newToday), inline: true },
          { name: "Entradas hoy", value: String(stats.joinsToday), inline: true },
          { name: "Salidas hoy", value: String(stats.leavesToday), inline: true },
          { name: "Mensajes hoy", value: String(stats.messagesToday), inline: true }
        )
        .setTimestamp();

      await interaction.reply({
        embeds: [embed],
        flags: MessageFlags.Ephemeral
      });
    }
  }
};

module.exports = {
  commands,
  handlers
};
