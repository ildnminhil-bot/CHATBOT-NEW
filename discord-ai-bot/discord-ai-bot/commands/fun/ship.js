const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('ship')
    .setDescription('Tinh % hop cua hai nguoi')
    .addUserOption((opt) => opt.setName('nguoi-1').setDescription('Nguoi thu nhat').setRequired(true))
    .addUserOption((opt) => opt.setName('nguoi-2').setDescription('Nguoi thu hai').setRequired(true)),
  async execute(interaction) {
    const u1 = interaction.options.getUser('nguoi-1');
    const u2 = interaction.options.getUser('nguoi-2');
    // Seed don gian tu ID de ket qua on dinh cho cung 1 cap
    const seed = (BigInt(u1.id) + BigInt(u2.id)) % 101n;
    const percent = Number(seed);

    let bar = '';
    const filled = Math.round(percent / 10);
    bar = '❤️'.repeat(filled) + '🤍'.repeat(10 - filled);

    await interaction.reply(`💘 **${u1.username}** + **${u2.username}** = **${percent}%**\n${bar}`);
  },
};
