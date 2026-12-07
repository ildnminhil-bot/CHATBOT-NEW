const { SlashCommandBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder().setName('joke').setDescription('Nghe mot cau noi dua (tieng Anh)'),
  async execute(interaction) {
    await interaction.deferReply();
    try {
      const res = await fetch('https://official-joke-api.appspot.com/random_joke');
      const data = await res.json();
      await interaction.editReply(`😄 ${data.setup}\n||${data.punchline}||`);
    } catch (err) {
      await interaction.editReply(`Khong the lay joke: ${err.message}`);
    }
  },
};
