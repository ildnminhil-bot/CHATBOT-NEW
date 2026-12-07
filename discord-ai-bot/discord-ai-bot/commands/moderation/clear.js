const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Xoa hang loat tin nhan trong kenh')
    .addIntegerOption((opt) =>
      opt.setName('so-luong').setDescription('So tin nhan can xoa (1-100)').setRequired(true),
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const amount = interaction.options.getInteger('so-luong');
    if (amount < 1 || amount > 100) {
      return interaction.reply({ content: 'So luong phai tu 1 den 100.', flags: MessageFlags.Ephemeral });
    }
    const deleted = await interaction.channel.bulkDelete(amount, true);
    await interaction.reply({ content: `Da xoa ${deleted.size} tin nhan.`, flags: MessageFlags.Ephemeral });
  },
};
