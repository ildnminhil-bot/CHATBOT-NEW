const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const warnings = require('../../utils/warningsStore');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('warnings')
    .setDescription('Xem danh sach canh cao cua mot thanh vien')
    .addUserOption((opt) => opt.setName('thanh-vien').setDescription('Thanh vien can xem').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getUser('thanh-vien');
    const list = warnings.getWarnings(interaction.guild.id, target.id);

    if (list.length === 0) {
      return interaction.reply(`**${target.tag}** chua co canh cao nao.`);
    }

    const text = list
      .map((w, i) => `**${i + 1}.** ${w.reason} — boi *${w.moderator}* (${new Date(w.date).toLocaleString('vi-VN')})`)
      .join('\n');

    await interaction.reply(`Danh sach canh cao cua **${target.tag}** (${list.length}):\n${text}`.slice(0, 1900));
  },
};
