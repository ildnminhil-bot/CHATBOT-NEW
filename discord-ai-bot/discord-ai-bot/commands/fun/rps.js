const { SlashCommandBuilder } = require('discord.js');

const CHOICES = ['bua', 'keo', 'bao'];
const BEATS = { bua: 'keo', keo: 'bao', bao: 'bua' };

module.exports = {
  cooldown: 2,
  data: new SlashCommandBuilder()
    .setName('rps')
    .setDescription('Choi oan tu ti (bua - keo - bao) voi bot')
    .addStringOption((opt) =>
      opt
        .setName('lua-chon')
        .setDescription('Lua chon cua ban')
        .setRequired(true)
        .addChoices(
          { name: 'Bua', value: 'bua' },
          { name: 'Keo', value: 'keo' },
          { name: 'Bao', value: 'bao' },
        ),
    ),
  async execute(interaction) {
    const user = interaction.options.getString('lua-chon');
    const bot = CHOICES[Math.floor(Math.random() * 3)];

    let result;
    if (user === bot) result = 'Hoa!';
    else if (BEATS[user] === bot) result = 'Ban thang!';
    else result = 'Ban thua!';

    await interaction.reply(`Ban chon **${user}**, bot chon **${bot}** -> ${result}`);
  },
};
