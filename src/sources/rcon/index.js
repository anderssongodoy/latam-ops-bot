function createRconSource() {
  return {
    async getServerInfo() {
      throw new Error("RCON source is not implemented yet.");
    },

    async getPlayerList() {
      throw new Error("RCON source is not implemented yet.");
    }
  };
}

module.exports = {
  createRconSource
};
