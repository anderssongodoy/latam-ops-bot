const { EmbedBuilder, MessageFlags, SlashCommandBuilder } = require("discord.js");
const { canManageBot, staffPermission } = require("../../discord/permissions");
const settingsRepository = require("./repository");

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Comprueba si el bot esta funcionando."),

  new SlashCommandBuilder()
    .setName("bot-status")
    .setDescription("Muestra el estado basico del bot.")
    .setDefaultMemberPermissions(staffPermission),

  new SlashCommandBuilder()
    .setName("setup-canal")
    .setDescription("Configura el canal de logs y reportes del bot.")
    .addChannelOption(option =>
      option
        .setName("canal")
        .setDescription("Canal de texto para logs y reportes.")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(staffPermission)
];

const handlers = {
  ping: {
    staffOnly: false,
    execute: async interaction => {
      await interaction.reply({
        content: "Pong. El bot esta funcionando.",
        flags: MessageFlags.Ephemeral
      });
    }
  },

  "bot-status": {
    staffOnly: true,
    execute: async interaction => {
      const settings = settingsRepository.getGuildSettings(interaction.guildId);
      const embed = new EmbedBuilder()
        .setColor(0x2b8cff)
        .setTitle("Estado del bot")
        .addFields(
          { name: "Servidor", value: interaction.guild?.name || "No disponible", inline: true },
          { name: "Canal staff", value: settings?.staff_channel_id ? `<#${settings.staff_channel_id}>` : "No configurado", inline: true },
          { name: "Arquitectura", value: "Modular: Discord + services + repositories + sources", inline: false }
        )
        .setTimestamp();

      await interaction.reply({
        embeds: [embed],
        flags: MessageFlags.Ephemeral
      });
    }
  },

  "setup-canal": {
    staffOnly: true,
    execute: async interaction => {
      if (!canManageBot(interaction)) {
        await interaction.reply({
          content: "Solo administradores o usuarios con Manage Server pueden configurar el canal.",
          flags: MessageFlags.Ephemeral
        });
        return;
      }

      const channel = interaction.options.getChannel("canal", true);

      if (!channel || !channel.isTextBased()) {
        await interaction.reply({
          content: "Selecciona un canal de texto valido.",
          flags: MessageFlags.Ephemeral
        });
        return;
      }

      settingsRepository.upsertGuildSettings({
        guildId: interaction.guildId,
        staffChannelId: channel.id,
        configuredBy: interaction.user.id
      });

      await interaction.reply({
        content: `Canal configurado: <#${channel.id}>`,
        flags: MessageFlags.Ephemeral
      });
    }
  }
};

module.exports = {
  commands,
  handlers
};
