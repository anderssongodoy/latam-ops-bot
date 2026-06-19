function createGameLogsSource() {
  return {
    async readRecentEvents() {
      throw new Error("Game logs source is not implemented yet.");
    }
  };
}

module.exports = {
  createGameLogsSource
};
