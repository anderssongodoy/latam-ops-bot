function nowISO() {
  return new Date().toISOString();
}

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function secondsBetween(startISO, endISO = nowISO()) {
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) return 0;

  return Math.max(0, Math.floor((end - start) / 1000));
}

function daysAgo(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date;
}

module.exports = {
  nowISO,
  todayKey,
  secondsBetween,
  daysAgo
};
