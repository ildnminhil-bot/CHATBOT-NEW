const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Tao mot embed tuy chinh (chi danh cho quan tri)')
    .addStringOption((opt) => opt.setName('tieu-de').setDescription('Tieu de embed').setRequired(true))
    .addStringOption((opt) => opt.setName('noi-dung').setDescription('Noi dung embed').setRequired(true))
    .addStringOption((opt) => opt.setName('mau-hex').setDescription('Ma mau hex, vi du #ff0000').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const title = interaction.options.getString('tieu-de');
    const desc = interaction.options.getString('noi-dung');
    const colorInput = interaction.options.getString('mau-hex');
    let color = 0x5865f2;
    if (colorInput && /^#?[0-9a-fA-F]{6}$/.test(colorInput)) {
      color = parseInt(colorInput.replace('#', ''), 16);
    }

    const embed = new EmbedBuilder().setTitle(title).setDescription(desc).setColor(color).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};
