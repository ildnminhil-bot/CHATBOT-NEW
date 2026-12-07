const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick mot thanh vien ra khoi server')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can kick').setRequired(true))
    .addStringOption((opt) => opt.setName('ly-do').setDescription('Ly do kick').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const reason = interaction.options.getString('ly-do') || 'Khong co ly do';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
      return interaction.reply({ content: 'Khong tim thay thanh vien nay trong server.', flags: MessageFlags.Ephemeral });
    }
    if (!member.kickable) {
      return interaction.reply({ content: 'Toi khong the kick thanh vien nay (co the do phan cap quyen).', flags: MessageFlags.Ephemeral });
    }

    await member.kick(reason);
    await interaction.reply(`Da kick **${target.tag}**. Ly do: ${reason}`);
  },
};
