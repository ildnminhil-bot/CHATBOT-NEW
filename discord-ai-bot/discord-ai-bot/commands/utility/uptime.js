const { SlashCommandBuilder } = require('discord.js');

function formatUptime(ms) {
  const sec = Math.floor(ms / 1000);
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${d} ngay ${h} gio ${m} phut ${s} giay`;
}

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('uptime').setDescription('Xem thoi gian bot da hoat dong lien tuc'),
  async execute(interaction) {
    await interaction.reply(`Bot da hoat dong lien tuc: **${formatUptime(interaction.client.uptime)}**`);
  },
};
