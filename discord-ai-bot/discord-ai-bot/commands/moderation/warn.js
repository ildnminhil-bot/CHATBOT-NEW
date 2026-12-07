const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const warnings = require('../../utils/warningsStore');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Canh cao mot thanh vien (luu lai lich su)')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can canh cao').setRequired(true))
    .addStringOption((opt) => opt.setName('ly-do').setDescription('Ly do canh cao').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const reason = interaction.options.getString('ly-do');

    const count = warnings.addWarning(interaction.guild.id, target.id, {
      reason,
      moderator: interaction.user.tag,
      date: new Date().toISOString(),
    });

    await interaction.reply(`Da canh cao **${target.tag}**. Ly do: ${reason}\nTong so canh cao: **${count}**`);

    await target.send(
      `Ban da bi canh cao tai server **${interaction.guild.name}**.\nLy do: ${reason}`,
    ).catch(() => {});
  },
};
