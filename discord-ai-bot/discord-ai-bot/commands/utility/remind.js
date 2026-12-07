const { SlashCommandBuilder, MessageFlags } = require('discord.js');

function parseDuration(str) {
  const match = str.match(/^(\d+)\s*(s|m|h|d)$/i);
  if (!match) return null;
  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return value * multipliers[unit];
}

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('remind')
    .setDescription('Nhac nho ban sau mot khoang thoi gian')
    .addStringOption((opt) =>
      opt.setName('thoi-gian').setDescription('Vi du: 10s, 5m, 2h, 1d').setRequired(true),
    )
    .addStringOption((opt) => opt.setName('noi-dung').setDescription('Noi dung can nhac').setRequired(true)),
  async execute(interaction) {
    const durationStr = interaction.options.getString('thoi-gian');
    const content = interaction.options.getString('noi-dung');
    const ms = parseDuration(durationStr);

    if (!ms || ms > 7 * 86400000) {
      return interaction.reply({
        content: 'Dinh dang thoi gian khong hop le. Dung: <so><s|m|h|d>, vi du 10m. Toi da 7 ngay.',
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.reply(`Da dat nhac nho sau **${durationStr}**: "${content}"`);
    setTimeout(() => {
      interaction.followUp(`⏰ <@${interaction.user.id}> Nhac nho: ${content}`).catch(() => {});
    }, ms);
  },
};
