const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban mot thanh vien khoi server')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can ban').setRequired(true))
    .addStringOption((opt) => opt.setName('ly-do').setDescription('Ly do ban').setRequired(false))
    .addIntegerOption((opt) => opt.setName('xoa-tin-nhan-ngay').setDescription('Xoa tin nhan trong bao nhieu ngay gan day (0-7)').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const reason = interaction.options.getString('ly-do') || 'Khong co ly do';
    const days = interaction.options.getInteger('xoa-tin-nhan-ngay') || 0;
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (member && !member.bannable) {
      return interaction.reply({ content: 'Toi khong the ban thanh vien nay (co the do phan cap quyen).', flags: MessageFlags.Ephemeral });
    }

    await interaction.guild.members.ban(target.id, { reason, deleteMessageSeconds: days * 86400 });
    await interaction.reply(`Da ban **${target.tag}**. Ly do: ${reason}`);
  },
};
