const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  cooldown: 2,
  data: new SlashCommandBuilder()
    .setName('dice')
    .setDescription('Tung mot con xuc xac')
    .addIntegerOption((opt) => opt.setName('so-mat').setDescription('So mat cua xuc xac (mac dinh 6)').setRequired(false)),
  async execute(interaction) {
    const sides = interaction.options.getInteger('so-mat') || 6;
    const result = Math.floor(Math.random() * sides) + 1;
    await interaction.reply(`🎲 Ban tung xuc xac ${sides} mat va duoc: **${result}**`);
  },
};
