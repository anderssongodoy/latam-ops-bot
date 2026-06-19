const { deployCommands } = require("../src/discord/deployCommands");

deployCommands().catch(error => {
  console.error(error);
  process.exit(1);
});
