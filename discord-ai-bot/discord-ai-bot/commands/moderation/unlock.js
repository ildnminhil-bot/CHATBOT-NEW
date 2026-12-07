const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('unlock')
    .setDescription('Mo khoa kenh hien tai')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, {
      SendMessages: null,
    });
    await interaction.reply('Da mo khoa kenh nay.');
  },
};
