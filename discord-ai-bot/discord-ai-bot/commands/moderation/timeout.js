const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Cam mot thanh vien chat tam thoi (timeout)')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can timeout').setRequired(true))
    .addIntegerOption((opt) => opt.setName('phut').setDescription('So phut timeout (toi da 40320 = 28 ngay)').setRequired(true))
    .addStringOption((opt) => opt.setName('ly-do').setDescription('Ly do').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const minutes = interaction.options.getInteger('phut');
    const reason = interaction.options.getString('ly-do') || 'Khong co ly do';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
      return interaction.reply({ content: 'Khong tim thay thanh vien nay.', flags: MessageFlags.Ephemeral });
    }
    if (!member.moderatable) {
      return interaction.reply({ content: 'Toi khong the timeout thanh vien nay.', flags: MessageFlags.Ephemeral });
    }

    await member.timeout(minutes * 60 * 1000, reason);
    await interaction.reply(`Da timeout **${target.tag}** trong ${minutes} phut. Ly do: ${reason}`);
  },
};
