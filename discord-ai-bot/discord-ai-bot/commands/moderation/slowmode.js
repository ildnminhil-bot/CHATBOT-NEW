const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Dat che do cham (slowmode) cho kenh hien tai')
    .addIntegerOption((opt) =>
      opt.setName('giay').setDescription('So giay cho giua moi tin nhan (0 de tat)').setRequired(true),
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    const seconds = interaction.options.getInteger('giay');
    if (seconds < 0 || seconds > 21600) {
      return interaction.reply({ content: 'Gia tri phai tu 0 den 21600 giay (6 tieng).', flags: MessageFlags.Ephemeral });
    }
    await interaction.channel.setRateLimitPerUser(seconds);
    await interaction.reply(
      seconds === 0 ? 'Da tat slowmode cho kenh nay.' : `Da dat slowmode: ${seconds} giay.`,
    );
  },
};
