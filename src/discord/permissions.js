const { PermissionFlagsBits } = require("discord.js");

function isStaff(interaction) {
  if (!interaction.memberPermissions) return false;

  return (
    interaction.memberPermissions.has(PermissionFlagsBits.Administrator) ||
    interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild) ||
    interaction.memberPermissions.has(PermissionFlagsBits.ModerateMembers) ||
    interaction.memberPermissions.has(PermissionFlagsBits.BanMembers) ||
    interaction.memberPermissions.has(PermissionFlagsBits.KickMembers)
  );
}

function canManageBot(interaction) {
  if (!interaction.memberPermissions) return false;

  return (
    interaction.memberPermissions.has(PermissionFlagsBits.Administrator) ||
    interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild)
  );
}

module.exports = {
  isStaff,
  canManageBot,
  staffPermission: PermissionFlagsBits.ModerateMembers
};
