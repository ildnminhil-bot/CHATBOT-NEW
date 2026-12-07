// events/messageCreate.js
// Xu ly tinh nang AFK: tu dong go AFK khi nguoi dung nhan tin tro lai,
// va thong bao khi co ai do nhac (@mention) mot nguoi dang AFK.

module.exports = {
  name: 'messageCreate',
  async execute(message) {
    if (message.author.bot) return;

    const afkCommand = message.client.commands.get('afk');
    if (!afkCommand) return;
    const afkUsers = afkCommand.afkUsers;

    // Neu nguoi gui dang AFK -> go AFK
    if (afkUsers.has(message.author.id)) {
      afkUsers.delete(message.author.id);
      message.reply('Da go trang thai AFK cho ban. Chao mung tro lai!').catch(() => {});
    }

    // Neu tin nhan nhac (@mention) toi nguoi dang AFK -> thong bao
    for (const [userId, data] of afkUsers.entries()) {
      if (message.mentions.users.has(userId) && userId !== message.author.id) {
        const since = `<t:${Math.floor(data.since / 1000)}:R>`;
        message.reply(`<@${userId}> dang AFK (${since}): ${data.reason}`).catch(() => {});
      }
    }
  },
};
