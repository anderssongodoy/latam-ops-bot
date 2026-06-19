const ping = require("../modules/core/commands");
const community = require("../modules/community/commands");

function getCommandDefinitions() {
  return [
    ...ping.commands,
    ...community.commands
  ];
}

function getCommandHandlers() {
  const handlers = new Map();

  for (const module of [ping, community]) {
    for (const [name, handler] of Object.entries(module.handlers)) {
      handlers.set(name, handler);
    }
  }

  return handlers;
}

module.exports = {
  getCommandDefinitions,
  getCommandHandlers
};
