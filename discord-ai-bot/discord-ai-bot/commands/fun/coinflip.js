const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  cooldown: 2,
  data: new SlashCommandBuilder().setName('coinflip').setDescription('Tung dong xu'),
  async execute(interaction) {
    const result = Math.random() < 0.5 ? 'Ngua (Heads)' : 'Sap (Tails)';
    await interaction.reply(`🪙 Ket qua: **${result}**`);
  },
};
