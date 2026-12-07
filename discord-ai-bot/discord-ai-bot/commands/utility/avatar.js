const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Xem anh dai dien cua mot thanh vien')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can xem (mac dinh: ban)').setRequired(false)),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien') || interaction.user;
    const embed = new EmbedBuilder()
      .setTitle(`Avatar cua ${target.tag}`)
      .setImage(target.displayAvatarURL({ size: 1024 }))
      .setColor(0xfee75c);
    await interaction.reply({ embeds: [embed] });
  },
};
