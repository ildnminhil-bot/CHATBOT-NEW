const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Bao bot noi mot cau (chi danh cho quan tri)')
    .addStringOption((opt) => opt.setName('noi-dung').setDescription('Noi dung bot se noi').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const content = interaction.options.getString('noi-dung');
    await interaction.reply({ content: 'Da gui!', flags: MessageFlags.Ephemeral });
    await interaction.channel.send(content.slice(0, 2000));
  },
};
