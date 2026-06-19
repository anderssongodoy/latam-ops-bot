function formatDuration(seconds) {
  const totalSeconds = Number(seconds || 0);

  if (totalSeconds <= 0) return "0 min";

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const parts = [];

  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);

  return parts.length ? parts.join(" ") : `${totalSeconds}s`;
}

function discordDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Fecha desconocida";

  return `<t:${Math.floor(date.getTime() / 1000)}:f>`;
}

function truncate(text, maxLength = 3900) {
  const value = String(text || "");
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 3)}...`;
}

module.exports = {
  formatDuration,
  discordDate,
  truncate
};
