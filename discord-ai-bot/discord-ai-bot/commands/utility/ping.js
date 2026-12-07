const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('ping').setDescription('Kiem tra do tre (latency) cua bot'),
  async execute(interaction) {
    const sent = await interaction.reply({ content: 'Dang do...', fetchReply: true });
    const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(
      `Pong!\nDo tre tin nhan: **${roundtrip}ms**\nDo tre API: **${Math.round(interaction.client.ws.ping)}ms**`,
    );
  },
};
