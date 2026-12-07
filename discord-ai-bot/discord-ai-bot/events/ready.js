const { ActivityType } = require('discord.js');

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`Da dang nhap thanh cong: ${client.user.tag}`);
    console.log(`Bot dang phuc vu ${client.guilds.cache.size} server.`);
    client.user.setPresence({
      activities: [{ name: '/help | AI Chatbot', type: ActivityType.Watching }],
      status: 'online',
    });
  },
};
