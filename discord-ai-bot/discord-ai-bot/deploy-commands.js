const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
const config = require('./config');

if (!config.token || !config.clientId) {
  console.error('[LOI] Thieu DISCORD_TOKEN hoac CLIENT_ID trong file .env.');
  process.exit(1);
}

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(commandsPath);

for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);
  if (!fs.statSync(folderPath).isDirectory()) continue;
  const commandFiles = fs.readdirSync(folderPath).filter((f) => f.endsWith('.js'));
  for (const file of commandFiles) {
    const command = require(path.join(folderPath, file));
    if ('data' in command && 'execute' in command) {
      commands.push(command.data.toJSON());
    }
  }
}

const rest = new REST().setToken(config.token);

(async () => {
  try {
    console.log(`Dang dang ky ${commands.length} lenh slash...`);

    let data;
    if (config.guildId) {
      // Dang ky rieng cho 1 server -> cap nhat gan nhu ngay lap tuc, phu hop khi dang test
      data = await rest.put(
        Routes.applicationGuildCommands(config.clientId, config.guildId),
        { body: commands },
      );
      console.log(`Da dang ky ${data.length} lenh cho server GUILD_ID=${config.guildId}.`);
    } else {
      // Dang ky toan cuc -> co the mat toi ~1 gio de cap nhat o moi server
      data = await rest.put(
        Routes.applicationCommands(config.clientId),
        { body: commands },
      );
      console.log(`Da dang ky ${data.length} lenh toan cuc (co the mat toi 1 gio de hien ra).`);
    }
  } catch (error) {
    console.error(error);
  }
})();
