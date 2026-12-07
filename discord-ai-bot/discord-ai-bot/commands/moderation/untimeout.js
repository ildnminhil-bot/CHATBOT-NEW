const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('untimeout')
    .setDescription('Go timeout cho mot thanh vien')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can go timeout').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);
    if (!member) {
      return interaction.reply({ content: 'Khong tim thay thanh vien nay.', flags: MessageFlags.Ephemeral });
    }
    await member.timeout(null);
    await interaction.reply(`Da go timeout cho **${target.tag}**.`);
  },
};
