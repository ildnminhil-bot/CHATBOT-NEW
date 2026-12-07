const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('lock')
    .setDescription('Khoa kenh hien tai (chan @everyone gui tin nhan)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, {
      SendMessages: false,
    });
    await interaction.reply('Da khoa kenh nay.');
  },
};
