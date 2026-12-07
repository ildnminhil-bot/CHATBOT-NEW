const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Go ban cho mot nguoi dung bang ID')
    .addStringOption((opt) => opt.setName('user-id').setDescription('ID Discord cua nguoi dung').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const userId = interaction.options.getString('user-id');
    try {
      await interaction.guild.members.unban(userId);
      await interaction.reply(`Da go ban cho user ID: ${userId}`);
    } catch (err) {
      await interaction.reply({ content: `Khong the go ban: ${err.message}`, flags: MessageFlags.Ephemeral });
    }
  },
};
