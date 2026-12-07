const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const memory = require('../../utils/memoryStore');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('reset')
    .setDescription('Xoa toan bo lich su tro chuyen voi AI cua ban (bat dau lai tu dau)'),
  async execute(interaction) {
    memory.resetHistory(interaction.user.id);
    await interaction.reply({
      content: 'Da xoa lich su hoi thoai cua ban. Ban co the bat dau mot cuoc tro chuyen moi!',
      flags: MessageFlags.Ephemeral,
    });
  },
};
