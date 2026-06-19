const repository = require("./repository");
const { todayKey } = require("../../utils/dates");

function getGeneralStats(guildId) {
  return repository.getGeneralStats(guildId, todayKey());
}

module.exports = {
  getGeneralStats
};
